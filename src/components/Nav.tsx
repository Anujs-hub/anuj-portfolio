import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { nav } from '../data/profile'
import { lockScroll, scrollToId, unlockScroll } from '../lib/scroll'
import { CloseIcon } from './Icons'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

export function Nav({ ready, theme, onThemeChange }: { ready: boolean; theme: 'dark' | 'light'; onThemeChange: (theme: 'dark' | 'light') => void }) {
  const [active, setActive] = useState<string>('home')
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const pendingNavigation = useRef<string | null>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ready])

  // Mobile menu: Esc to close, basic focus trap, restore focus
  useEffect(() => {
    if (!open) return
    lockScroll()
    const toggle = toggleRef.current
    const links = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('button,a') ?? [])
    links()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') {
        const l = [toggleRef.current!, ...links()]
        const i = l.indexOf(document.activeElement as HTMLElement)
        e.preventDefault()
        l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length]?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      unlockScroll()
      toggle?.focus()
    }
  }, [open])

  const go = (id: string) => {
    if (open) {
      pendingNavigation.current = id
      setOpen(false)
      return
    }
    scrollToId(id)
  }

  return (
    <>
      <motion.div aria-hidden className="fixed left-0 right-0 top-0 z-[120] h-[2px] origin-left bg-accent" style={{ scaleX: reduced ? scrollYProgress : progress }} />
      <motion.header
        initial={reduced ? false : { y: -80, opacity: 0 }}
        animate={ready ? (reduced ? { opacity: 1 } : { y: 0, opacity: 1 }) : {}}
        transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, ease: MOTION_EASE }}
        className={`fixed inset-x-0 top-3 z-[110] transition-[background,border-color,box-shadow] duration-300 ease-studio`}
      >
        <nav aria-label="Primary" className="site-container">
          <div className={`flex h-14 items-center justify-between rounded-full border px-3 shadow-soft transition-colors duration-300 ease-studio md:h-16 md:px-5 ${solid || open ? 'border-line bg-ink/95' : 'border-line/70 bg-ink/85'}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); go('home') }} className="font-display text-lg font-bold tracking-tight" aria-label="Anuj Singh, back to top">
            ANUJ<span className="text-accent">.</span>SINGH
          </a>
          <ul className="hidden items-center gap-1 xl:flex">
            {nav.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => { e.preventDefault(); go(n.id) }}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative block px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${active === n.id ? 'text-paper' : 'text-mute hover:text-paper'}`}
                >
                  <span className="mr-1.5 text-accent/70">{String(i + 1).padStart(2, '0')}</span>
                  {n.label}
                  {active === n.id && (reduced
                    ? <span className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" />
                    : <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" transition={{ duration: MOTION_DURATION.hover, ease: MOTION_EASE }} />)}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
              className="relative z-[130] flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper transition-colors hover:border-accent hover:text-accent"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/></svg>
              )}
            </button>
            <button
              ref={toggleRef}
              className="relative z-[130] flex h-11 items-center gap-3 rounded-full border border-line px-4 font-mono text-xs uppercase tracking-[0.14em] xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => {
                if (!open) pendingNavigation.current = null
                setOpen(!open)
              }}
            >
              {open ? <CloseIcon /> : <span aria-hidden className="grid gap-1"><i className="block h-px w-5 bg-paper" /><i className="block h-px w-3 bg-accent" /></span>}
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence onExitComplete={() => {
        const id = pendingNavigation.current
        if (!id) return
        pendingNavigation.current = null
        scrollToId(id)
      }}>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduced ? { opacity: 0, pointerEvents: 'none' } : { clipPath: 'inset(0 0 100% 0)', pointerEvents: 'none' }}
            transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, ease: MOTION_EASE }}
            className="grid-bg fixed inset-0 z-[105] flex flex-col justify-center bg-ink px-6 pt-20"
          >
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={reduced ? false : { y: 30, opacity: 0 }} animate={reduced ? { opacity: 1 } : { y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, ease: MOTION_EASE, delay: reduced ? 0 : 0.15 + i * 0.04 }}>
                  <button
                    onClick={() => go(n.id)}
                    aria-current={active === n.id ? 'true' : undefined}
                    className={`flex w-full items-baseline gap-4 py-2 text-left font-display text-section font-bold uppercase leading-none ${active === n.id ? 'text-accent' : 'text-paper'}`}
                  >
                    <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, '0')}</span>
                    {n.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
