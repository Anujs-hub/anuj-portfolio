import { useRef, type ReactNode } from 'react'
import { useFinePointer, useReducedMotion } from '../lib/hooks'

export function TiltCard({ children, className = '', max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || !fine || reduced) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.transform = `rotateY(${(x - 0.5) * max * 2}deg) rotateX(${(0.5 - y) * max * 2}deg)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return (
    <div className="[perspective:1000px]" onPointerMove={move} onPointerLeave={leave}>
      <div ref={ref} className={`relative transition-transform duration-300 ease-studio ${className}`}>
        {children}
      </div>
    </div>
  )
}
