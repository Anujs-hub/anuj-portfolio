import { useEffect, useState, useSyncExternalStore } from 'react'

function subscribeMq(query: string) {
  return (cb: () => void) => {
    const mq = window.matchMedia(query)
    mq.addEventListener('change', cb)
    return () => mq.removeEventListener('change', cb)
  }
}

export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    subscribeMq(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  )
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')
/** Fine pointer with hover: mouse / trackpad. */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')
export const useDesktop = () => useMediaQuery('(min-width: 1024px)')

let webglCache: boolean | null = null
export function hasWebGL(): boolean {
  if (webglCache !== null) return webglCache
  try {
    const c = document.createElement('canvas')
    webglCache = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    webglCache = false
  }
  return webglCache
}

export function useWebGL() {
  const [ok, setOk] = useState(false)
  useEffect(() => setOk(hasWebGL()), [])
  return ok
}

/** Tracks whether an element is on screen, to pause heavy loops. */
export function useOnScreen<T extends Element>(ref: React.RefObject<T | null>, rootMargin = '200px', onEnter?: () => void) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      setOn(e.isIntersecting)
      if (e.isIntersecting) onEnter?.()
    }, { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin, onEnter])
  return on
}
