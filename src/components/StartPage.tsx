import { useCallback, useEffect, useRef, useState } from 'react'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { useReducedMotion } from '../lib/hooks'

interface StartPageProps {
  theme: 'dark' | 'light'
  onThemeChange: (theme: 'dark' | 'light') => void
  onDone: () => void
}

export function StartPage({ theme, onThemeChange, onDone }: StartPageProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const leaveTimer = useRef<number | null>(null)
  const speed = useRef(0.004)
  const depth = useRef(0)
  const leaving = useRef(false)
  const scrollLocked = useRef(false)
  const beginRef = useRef<() => void>(() => {})
  const [isLeaving, setIsLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const reduced = useReducedMotion()

  const releaseScroll = useCallback(() => {
    if (!scrollLocked.current) return
    scrollLocked.current = false
    unlockScroll()
  }, [])

  const begin = useCallback(() => {
    if (leaving.current) return
    leaving.current = true
    setIsLeaving(true)
    try { sessionStorage.setItem('intro-seen', '1') } catch { /* private mode */ }

    if (reduced) {
      releaseScroll()
      setGone(true)
      onDone()
      return
    }

    leaveTimer.current = window.setTimeout(() => {
      releaseScroll()
      setGone(true)
      onDone()
    }, 900)
  }, [onDone, reduced, releaseScroll])

  useEffect(() => { beginRef.current = begin }, [begin])

  useEffect(() => {
    lockScroll()
    scrollLocked.current = true
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') beginRef.current()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (leaveTimer.current !== null) window.clearTimeout(leaveTimer.current)
      releaseScroll()
    }
  }, [releaseScroll])

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return

    let width = 0
    let height = 0
    let frame = 0
    let mouseX = 0
    let mouseY = 0
    let smoothX = 0
    let smoothY = 0

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      element.width = Math.round(width * ratio)
      element.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = () => {
      const styles = getComputedStyle(document.documentElement)
      const accent = styles.getPropertyValue('--accent').trim()
      const text = styles.getPropertyValue('--text').trim()
      context.clearRect(0, 0, width, height)
      smoothX += (mouseX - smoothX) * 0.05
      smoothY += (mouseY - smoothY) * 0.05
      depth.current += speed.current
      if (leaving.current) speed.current *= 1.09

      const centerX = width * (width > height ? 0.66 : 0.5)
      const centerY = height * (width > height ? 0.46 : 0.3)
      const base = Math.min(width, height) * 0.09

      for (let i = 0; i < 22; i++) {
        const progress = ((i / 22 - depth.current) % 1 + 1) % 1
        const size = base / (progress + 0.06)
        const angle = progress * 2.2 + depth.current * 1.5
        const x = centerX - smoothX * 220 * (1 - progress)
        const y = centerY - smoothY * 160 * (1 - progress)
        context.save()
        context.translate(x, y)
        context.rotate(angle * 0.6 + smoothX * 0.3)
        context.globalAlpha = Math.min(1, (1 - progress) * 1.3) * Math.min(1, progress * 8)
        context.strokeStyle = i % 5 ? text : accent
        context.lineWidth = i % 5 ? 1 : 3
        context.strokeRect(-size, -size, size * 2, size * 2)
        context.restore()
      }

      if (!reduced) frame = window.requestAnimationFrame(draw)
    }

    const onPointerMove = (event: PointerEvent) => {
      mouseX = event.clientX / width - 0.5
      mouseY = event.clientY / height - 0.5
    }
    const onResize = () => {
      resize()
      if (reduced) draw()
    }

    resize()
    draw()
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [reduced, theme])

  if (gone) return null

  return (
    <div role="dialog" aria-modal="true" aria-label="Welcome to Anuj Singh's portfolio" className={`start-screen${isLeaving ? ' start-screen--leaving' : ''}`}>
      <img src="/images/portrait-cutout.webp" alt="" aria-hidden="true" width="1" height="1" loading="eager" decoding="async" className="sr-only" />
      <canvas ref={canvas} className="start-screen__canvas" aria-hidden="true" />
      <button
        type="button"
        className="start-screen__theme"
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
      >
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
      <main className="start-screen__content">
        <h1>Anuj<br />Singh</h1>
        <p>Electronics by foundation. Software by creation.</p>
        <a
          href="#main"
          className="start-screen__go"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey) return
            event.preventDefault()
            begin()
          }}
        >
          Go to portfolio <span aria-hidden="true">→</span>
        </a>
      </main>
    </div>
  )
}
