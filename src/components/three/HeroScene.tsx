import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../../lib/sceneState'
import type { ScenePalette } from '../../lib/theme'

const COUNT = 128
const CODE_STROKES: [number, number, number, number][] = [
  [-1.4, 0.8, -0.75, 0], [-0.75, 0, -1.4, -0.8],
  [-0.42, 0.8, -0.05, 0], [-0.05, 0, -0.42, -0.8],
  [0.35, 0.8, 0.35, -0.8], [0.35, 0.8, 0.78, 0.65], [0.78, 0.65, 0.92, 0.3],
  [0.35, 0, 0.78, 0.15], [0.78, 0.15, 0.92, -0.2], [0.92, -0.2, 0.78, -0.55],
  [0.78, -0.55, 0.35, -0.8],
]

function createShapes() {
  const chip = new Float32Array(COUNT * 3)
  const code = new Float32Array(COUNT * 3)
  const network = new Float32Array(COUNT * 3)

  for (let i = 0; i < COUNT; i++) {
    const offset = i * 3
    if (i < 64) {
      const col = i % 8, row = Math.floor(i / 8)
      chip[offset] = (col - 3.5) * 0.22
      chip[offset + 1] = (3.5 - row) * 0.2
      chip[offset + 2] = 0.04 * Math.sin(i)
    } else if (i < 104) {
      const edge = Math.floor((i - 64) / 10), t = ((i - 64) % 10) / 9
      chip[offset] = edge < 2 ? (t - 0.5) * 1.8 : (edge === 2 ? -1 : 1) * 1.05
      chip[offset + 1] = edge < 2 ? (edge === 0 ? 1 : -1) * 0.92 : (0.5 - t) * 1.6
      chip[offset + 2] = 0
    } else {
      const t = (i - 104) / 24
      const side = i % 4
      chip[offset] = side < 2 ? (side === 0 ? -1.1 : 1.1) * (1 + t * 0.8) : (t - 0.5) * 2.8
      chip[offset + 1] = side < 2 ? (t - 0.5) * 1.8 : (side === 2 ? 1 : -1) * (0.9 + t * 0.6)
      chip[offset + 2] = -0.05
    }

    const stroke = CODE_STROKES[i % CODE_STROKES.length]
    const step = Math.floor(i / CODE_STROKES.length) / Math.ceil(COUNT / CODE_STROKES.length)
    code[offset] = THREE.MathUtils.lerp(stroke[0], stroke[2], step)
    code[offset + 1] = THREE.MathUtils.lerp(stroke[1], stroke[3], step)
    code[offset + 2] = 0.04 * Math.sin(i * 2.7)

    const phi = Math.acos(1 - 2 * (i + 0.5) / COUNT)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    network[offset] = 1.52 * Math.sin(phi) * Math.cos(theta)
    network[offset + 1] = 1.52 * Math.cos(phi)
    network[offset + 2] = 1.52 * Math.sin(phi) * Math.sin(theta)
  }

  const edges: number[] = []
  for (let i = 0; i < COUNT; i++) {
    if (i % 3 === 0 && i + 1 < COUNT) edges.push(i, i + 1)
    if (i % 4 === 0 && i + 9 < COUNT) edges.push(i, i + 9)
  }
  return { chip, code, network, edges }
}

function ParticleSystem({ colors, onReady }: { colors: ScenePalette; onReady: () => void }) {
  const group = useRef<THREE.Group>(null)
  const points = useRef<THREE.Points>(null)
  const links = useRef<THREE.LineSegments>(null)
  const firstFrame = useRef(true)
  const shapes = useMemo(() => createShapes(), [])
  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(shapes.chip.slice(), 3))
    return geometry
  }, [shapes])
  const edgeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(shapes.edges.length * 3), 3))
    return geometry
  }, [shapes])
  useFrame(({ camera, pointer }, delta) => {
    const progress = THREE.MathUtils.clamp(sceneState.morph, 0, 1)
    const codeMix = THREE.MathUtils.smoothstep(progress, 0, 0.52)
    const networkMix = THREE.MathUtils.smoothstep(progress, 0.48, 1)
    const pointObject = points.current, linkObject = links.current
    if (!pointObject || !linkObject) return
    const positions = (pointObject.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array
    const linePositions = (linkObject.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array

    for (let i = 0; i < COUNT; i++) {
      const offset = i * 3
      for (let axis = 0; axis < 3; axis++) {
        const from = progress < 0.5
          ? THREE.MathUtils.lerp(shapes.chip[offset + axis], shapes.code[offset + axis], codeMix)
          : THREE.MathUtils.lerp(shapes.code[offset + axis], shapes.network[offset + axis], networkMix)
        positions[offset + axis] = from
      }
    }
    const edgeFade = THREE.MathUtils.smoothstep(progress, 0.4, 0.78)
    for (let i = 0; i < shapes.edges.length; i += 2) {
      const a = shapes.edges[i] * 3, b = shapes.edges[i + 1] * 3, target = i / 2 * 6
      for (let axis = 0; axis < 3; axis++) {
        linePositions[target + axis] = THREE.MathUtils.lerp(positions[a + axis], shapes.network[a + axis], edgeFade)
        linePositions[target + 3 + axis] = THREE.MathUtils.lerp(positions[b + axis], shapes.network[b + axis], edgeFade)
      }
    }
    ;(pointObject.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true
    ;(linkObject.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true
    if (linkObject.material instanceof THREE.LineBasicMaterial) linkObject.material.opacity = edgeFade * 0.55

    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.16, 2.2, delta)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.09, 2.2, delta)
    }
    camera.position.x = THREE.MathUtils.damp(camera.position.x, 0.18 + progress * 0.3, 1.3, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15 + progress * 0.2, 1.3, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 6.1 - progress * 0.5, 1.3, delta)
    camera.lookAt(0, 0, 0)
    if (firstFrame.current) {
      firstFrame.current = false
      onReady()
    }
  })

  return (
    <group ref={group}>
      <points ref={points} geometry={particleGeometry}>
        <pointsMaterial color={colors.accent} size={0.075} sizeAttenuation transparent opacity={0.95} depthWrite={false} />
      </points>
      <lineSegments ref={links} geometry={edgeGeometry}>
        <lineBasicMaterial color={colors.muted} transparent opacity={0} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

export default function HeroScene({ active, reduced, colors, pixelRatio, onReady }: { active: boolean; reduced: boolean; colors: ScenePalette; pixelRatio: number; onReady: () => void }) {
  return (
    <Canvas
      frameloop={active && !reduced ? 'always' : 'never'}
      dpr={[1, pixelRatio]}
      camera={{ position: [0, 0.15, 6.1], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden
    >
      <ambientLight intensity={0.8} />
      <ParticleSystem colors={colors} onReady={onReady} />
    </Canvas>
  )
}
