import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

export function Counter({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduced = useReducedMotion()
  const [n, setN] = useState(reduced ? value : 0)
  useEffect(() => {
    if (!inView || reduced) return
    const c = animate(0, value, { duration: MOTION_DURATION.reveal, ease: MOTION_EASE, onUpdate: setN })
    return () => c.stop()
  }, [inView, value, reduced])
  return <span ref={ref} aria-label={`${value.toFixed(decimals)}${suffix}`}>{n.toFixed(decimals)}{suffix}</span>
}
