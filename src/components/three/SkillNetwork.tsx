import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { groups, skills, type GroupId } from '../../data/skills'
import type { ScenePalette } from '../../lib/theme'

interface NodePosition {
  name: string
  group: GroupId
  position: [number, number, number]
}

function createGraph() {
  const hubs = groups.map((group, i) => {
    const angle = (group.angle * Math.PI) / 180
    return {
      id: group.id,
      label: group.label,
      position: [Math.cos(angle) * 1.15, Math.sin(angle) * 0.78, Math.sin(angle * 1.7) * 0.55] as [number, number, number],
      index: i,
    }
  })
  const nodes: NodePosition[] = []
  for (const hub of hubs) {
    const related = skills.filter((skill) => skill.group === hub.id)
    related.forEach((skill, i) => {
      const angle = (i / Math.max(related.length, 1)) * Math.PI * 2
      nodes.push({
        name: skill.name,
        group: skill.group,
        position: [
          hub.position[0] + Math.cos(angle) * 0.52,
          hub.position[1] + Math.sin(angle) * 0.42,
          hub.position[2] + Math.sin(angle * 1.5) * 0.36,
        ],
      })
    })
  }
  const linePositions: number[] = []
  const addLine = (a: [number, number, number], b: [number, number, number]) => linePositions.push(...a, ...b)
  hubs.forEach((hub, i) => {
    addLine([0, 0, 0], hub.position)
    const related = nodes.filter((node) => node.group === hub.id)
    related.forEach((node) => addLine(hub.position, node.position))
    addLine(hub.position, hubs[(i + 1) % hubs.length].position)
  })
  return { hubs, nodes, linePositions }
}

function Network({ activeSkill, colors, onReady }: { activeSkill: string | null; colors: ScenePalette; onReady: () => void }) {
  const root = useRef<THREE.Group>(null)
  const firstFrame = useRef(true)
  const graph = useMemo(() => createGraph(), [])
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(graph.linePositions, 3))
    return g
  }, [graph])
  const selected = skills.find((skill) => skill.name === activeSkill)

  useFrame(({ pointer }, delta) => {
    if (!root.current) return
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, 0.16 + pointer.x * 0.1, 1.5, delta)
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -pointer.y * 0.06, 1.5, delta)
    if (firstFrame.current) {
      firstFrame.current = false
      onReady()
    }
  })

  return (
    <group ref={root}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color={colors.muted} transparent opacity={0.42} />
      </lineSegments>
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.22, 1]} />
        <meshStandardMaterial color={colors.accent} roughness={0.38} metalness={0.15} />
      </mesh>
      {graph.hubs.map((hub) => {
        const emphasized = !selected || selected.group === hub.id
        return (
          <mesh key={hub.id} position={hub.position} scale={emphasized ? 1 : 0.75}>
            <icosahedronGeometry args={[0.13, 1]} />
            <meshStandardMaterial color={colors.accent} transparent opacity={emphasized ? 1 : 0.35} />
          </mesh>
        )
      })}
      {graph.nodes.map((node) => {
        const emphasized = !selected || selected.name === node.name || selected.group === node.group
        return (
          <mesh key={node.name} position={node.position} scale={activeSkill === node.name ? 1.6 : 1}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshStandardMaterial color={emphasized ? colors.accent : colors.muted} transparent opacity={emphasized ? 0.95 : 0.18} />
          </mesh>
        )
      })}
      <ambientLight intensity={1.2} />
      <pointLight position={[2, 2, 3]} color={colors.accent} intensity={3} distance={7} />
    </group>
  )
}

export default function SkillNetwork({ active, reduced, activeSkill, colors, pixelRatio, onReady }: { active: boolean; reduced: boolean; activeSkill: string | null; colors: ScenePalette; pixelRatio: number; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden
      frameloop={active && !reduced ? 'always' : 'never'}
      dpr={[1, pixelRatio]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
    >
      <Network activeSkill={activeSkill} colors={colors} onReady={onReady} />
    </Canvas>
  )
}
