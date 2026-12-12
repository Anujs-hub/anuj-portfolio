import { useEffect, useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useOnScreen, useReducedMotion } from '../lib/hooks'
import { clamp } from '../lib/format'

interface P { ch: string; sx: number; sy: number; tx: number; ty: number; d: number; ph: number }
interface Box { x: number; y: number; w: number; h: number; label?: string }

const SRC = 'def evaluate(request, rules): deny = [r for r in rules if r.matches(request)] if deny: return DENY risk = score(request) return ALLOW if risk < 40 else STEP_UP audit.write(decision) '

const boxes: Box[] = [
  { x: 0.34, y: 0.06, w: 0.32, h: 0.13, label: 'CLIENT' },
  { x: 0.1, y: 0.3, w: 0.8, h: 0.12, label: 'API · VALIDATION' },
  { x: 0.1, y: 0.54, w: 0.23, h: 0.14, label: 'POLICY' },
  { x: 0.385, y: 0.54, w: 0.23, h: 0.14, label: 'RISK' },
  { x: 0.67, y: 0.54, w: 0.23, h: 0.14, label: 'AUDIT' },
  { x: 0.26, y: 0.8, w: 0.48, h: 0.13, label: 'DATABASE' },
]
const links: [number, number, number, number][] = [
  [0.5, 0.19, 0.5, 0.3], [0.215, 0.42, 0.215, 0.54], [0.5, 0.42, 0.5, 0.54], [0.785, 0.42, 0.785, 0.54],
  [0.215, 0.68, 0.4, 0.8], [0.5, 0.68, 0.5, 0.8], [0.785, 0.68, 0.6, 0.8],
]

function sampleTargets(w: number, h: number, n: number) {
  const segs: [number, number, number, number][] = []
  boxes.forEach((b) => {
    const x = b.x * w, y = b.y * h, bw = b.w * w, bh = b.h * h
    segs.push([x, y, x + bw, y], [x + bw, y, x + bw, y + bh], [x + bw, y + bh, x, y + bh], [x, y + bh, x, y])
  })
  links.forEach(([a, b, c, d]) => segs.push([a * w, b * h, c * w, d * h]))
  const lens = segs.map(([a, b, c, d]) => Math.hypot(c - a, d - b))
  const total = lens.reduce((s, l) => s + l, 0)
  const pts: [number, number][] = []
  segs.forEach((s, i) => {
    const k = Math.max(2, Math.round((lens[i] / total) * n))
    for (let j = 0; j < k; j++) { const t = j / k; pts.push([s[0] + (s[2] - s[0]) * t, s[1] + (s[3] - s[1]) * t]) }
  })
  return pts
}

/** Code glyphs fall as rain, then (driven by scroll) assemble into a layered architecture diagram. */
export function CodeToArchitecture() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const caption = useRef<HTMLParagraphElement>(null)
  const progress = useRef(0)
  const reduced = useReducedMotion()
  const visible = useOnScreen(sticky, '100px')
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => { progress.current = reduced ? 1 : v })
  useEffect(() => { if (reduced) progress.current = 1 }, [reduced])

  useEffect(() => {
    const cv = canvas.current!, ctx = cv.getContext('2d')!
    let w = 0, h = 0, dpr = 1, particles: P[] = [], raf = 0, lastDraw = 0
    const build = () => {
      const r = cv.getBoundingClientRect()
      dpr = Math.min(1.5, window.devicePixelRatio || 1)
      w = r.width; h = r.height
      cv.width = w * dpr; cv.height = h * dpr
      const mobile = w < 640
      const targets = sampleTargets(w, h, mobile ? 360 : 720)
      particles = targets.map(([tx, ty], i) => ({
        ch: SRC[i % SRC.length], tx, ty, sx: Math.random() * w, sy: Math.random() * h,
        d: Math.random() * 0.5, ph: Math.random() * 1000,
      }))
    }
    build()
    const ro = new ResizeObserver(build)
    ro.observe(cv)

    const draw = (now: number) => {
      raf = 0
      if (!visible) return
      if (now - lastDraw < 24) { raf = requestAnimationFrame(draw); return }
      lastDraw = now
      const p = reduced ? 1 : progress.current
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.font = `${w < 640 ? 10 : 12}px "Inter Variable", sans-serif`
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      const t = reduced ? 0 : now / 1000
      const form = clamp((p - 0.05) / 0.8, 0, 1)
      const solid = clamp((p - 0.82) / 0.12, 0, 1)
      const paper = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim()

      // faint architecture lines appear once assembled
      if (solid > 0) {
        ctx.strokeStyle = `rgba(${accent},${0.55 * solid})`; ctx.lineWidth = 1
        boxes.forEach((b) => ctx.strokeRect(b.x * w, b.y * h, b.w * w, b.h * h))
        links.forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a * w, b * h); ctx.lineTo(c * w, d * h); ctx.stroke() })
        ctx.fillStyle = paper
        ctx.globalAlpha = solid
        ctx.font = `600 ${w < 640 ? 9 : 12}px "Inter Variable", sans-serif`
        boxes.forEach((b) => b.label && ctx.fillText(b.label, (b.x + b.w / 2) * w, (b.y + b.h / 2) * h))
        ctx.font = `${w < 640 ? 10 : 12}px "Inter Variable", sans-serif`
        ctx.globalAlpha = 1
      }

      for (const q of particles) {
        const e = clamp((form - q.d * 0.6) / (1 - q.d * 0.6), 0, 1)
        const k = e * e * (3 - 2 * e)
        const drift = (1 - k)
        const sx = q.sx + Math.sin(t * 0.6 + q.ph) * 14 * drift
        const sy = reduced ? q.ty : (q.sy + t * 26 * (0.5 + q.d)) % h
        const x = sx + (q.tx - sx) * k
        const y = sy + (q.ty - sy) * k
        if (k > 0.97) { ctx.fillStyle = `rgba(${accent},0.95)`; ctx.fillRect(x - 1, y - 1, 2, 2) }
        else { ctx.fillStyle = k > 0.5 ? `rgb(${accent})` : paper; ctx.globalAlpha = 0.25 + k * 0.6; ctx.fillText(q.ch, x, y); ctx.globalAlpha = 1 }
      }
      if (caption.current) caption.current.textContent = p < 0.12 ? '01 — Code' : p < 0.82 ? '02 — Structure emerging' : '03 — System architecture'
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [visible, reduced])

  return (
    <div ref={wrap} className={reduced ? 'relative' : 'relative h-[280vh]'}>
      <div ref={sticky} className={reduced ? 'relative h-[70vh]' : 'sticky top-0 flex h-screen items-center'}>
        <div className="site-container--narrow mx-auto w-full">
          <div className="mb-4 flex items-center justify-between">
            <p ref={caption} className="mono-label text-mute" aria-live="off">01 — Code</p>
            <p className="mono-label">Code → Architecture</p>
          </div>
          <div className="relative h-[62vh] min-h-[360px] overflow-hidden rounded-3xl border border-line bg-ink-2/60">
            <div aria-hidden className="grid-bg absolute inset-0 opacity-30" />
            <canvas ref={canvas} className="absolute inset-0 h-full w-full" role="img" aria-label="Animation: falling code characters assemble into a layered software architecture diagram with client, API, policy, risk, audit and database blocks." />
          </div>
        </div>
      </div>
    </div>
  )
}
