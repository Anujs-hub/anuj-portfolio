import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null
let lockCount = 0
let previousOverflow = ''

export function startSmoothScroll(): () => void {
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
  const onScroll = () => ScrollTrigger.update()
  lenis.on('scroll', onScroll)
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.off('scroll', onScroll)
    lenis?.destroy()
    lenis = null
  }
}

export const lockScroll = () => {
  lockCount += 1
  if (lockCount > 1) return
  previousOverflow = document.documentElement.style.overflow
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}
export const unlockScroll = () => {
  if (lockCount === 0) return
  lockCount -= 1
  if (lockCount > 0) return
  lenis?.start()
  document.documentElement.style.overflow = previousOverflow
  previousOverflow = ''
}

export function scrollToId(id: string, instant = false) {
  const el = document.getElementById(id)
  if (!el) return
  if (history.replaceState) history.replaceState(null, '', id === 'home' ? '#' : `#${id}`)
  if (lenis) lenis.scrollTo(el, { offset: id === 'home' ? 0 : -8, duration: instant ? 0 : 1.4 })
  else el.scrollIntoView({ behavior: 'auto', block: 'start' })
  // Keep keyboard focus order sensible after jumping
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

export { gsap, ScrollTrigger }
