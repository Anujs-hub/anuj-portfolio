import { useRef, useState } from 'react'
import type { Project } from '../data/projects'
import { IllustrativeVisual } from './IllustrativeVisual'
import { AssetImage } from './AssetImage'
import { useFinePointer, useReducedMotion } from '../lib/hooks'

/** Project screenshot frame with a subtle pointer tilt. */
export function BrowserMockup({ project, className = '' }: { project: Project; className?: string }) {
  const [i, setI] = useState(0)
  const card = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const img = project.images[i]

  const move = (e: React.PointerEvent) => {
    const el = card.current
    if (!el || !fine || reduced) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.transform = `rotateY(${(x - 0.5) * 8}deg) rotateX(${(0.5 - y) * 6}deg)`
  }
  const leave = () => { if (card.current) card.current.style.transform = '' }

  return (
    <div className={`[perspective:1200px] ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div ref={card} className="relative overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-soft transition-transform duration-300 ease-studio [transform-style:preserve-3d]">
        <div className="flex items-center gap-3 border-b border-line bg-ink px-4 py-3">
          <span className="flex gap-1.5" aria-hidden><i className="h-2 w-2 rounded-full bg-mute/50" /><i className="h-2 w-2 rounded-full bg-mute/50" /><i className="h-2 w-2 rounded-full bg-mute/50" /></span>
          <span className="mono-label mx-auto max-w-[70%] truncate rounded-md bg-ink-2 px-4 py-1 normal-case tracking-normal">{project.address}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          {project.illustrative || !img ? (
            <IllustrativeVisual />
          ) : (
            <AssetImage key={img.src} src={img.src} alt={img.alt} fallbackLabel="Screenshot unavailable" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
          )}
          <div className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-paper backdrop-blur">
            {project.illustrative ? 'Illustrative visual · not a screenshot' : `Screenshot · ${img?.caption}`}
          </div>
        </div>
        {project.images.length > 1 && (
          <div className="flex items-center justify-center gap-2 border-t border-line bg-ink p-2.5">
            {project.images.map((im, k) => (
              <button key={im.src} onClick={() => setI(k)} aria-label={`Show ${im.caption}`} aria-pressed={i === k}
                className={`rounded-full px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${i === k ? 'bg-accent text-button-text' : 'text-mute hover:text-paper'}`}>{im.caption}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
