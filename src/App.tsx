import { useCallback, useEffect, useState } from 'react'
import { StartPage } from './components/StartPage'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Process } from './sections/Process'
import { Journey } from './sections/Journey'
import { Certificates } from './sections/Certificates'
import { Resume } from './sections/Resume'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { startSmoothScroll, ScrollTrigger } from './lib/scroll'
import { useMediaQuery, useReducedMotion } from './lib/hooks'
import { readScenePalette, type ScenePalette } from './lib/theme'

function introAlreadySeen() {
  try { return sessionStorage.getItem('intro-seen') === '1' } catch { return false }
}

export default function App() {
  const reduced = useReducedMotion()
  const desktopPointer = useMediaQuery('(min-width: 768px) and (hover: hover) and (pointer: fine)')
  const [showIntro] = useState(() => !introAlreadySeen())
  const [ready, setReady] = useState(!showIntro)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      if (saved === 'dark' || saved === 'light') return saved
    } catch { /* private mode */ }
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const [scenePalette, setScenePalette] = useState<ScenePalette>(readScenePalette)
  const onDone = useCallback(() => setReady(true), [])
  const changeTheme = useCallback((nextTheme: 'dark' | 'light') => {
    document.documentElement.dataset.theme = nextTheme
    setScenePalette(readScenePalette())
    setTheme(nextTheme)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const styles = getComputedStyle(document.documentElement)
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* private mode */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', styles.getPropertyValue('--background').trim())
  }, [theme])

  useEffect(() => {
    if (reduced || !desktopPointer) return
    return startSmoothScroll()
  }, [desktopPointer, reduced])

  // Refresh trigger positions once images / fonts have settled
  useEffect(() => {
    const r = () => ScrollTrigger.refresh()
    window.addEventListener('load', r)
    document.fonts?.ready.then(r)
    return () => window.removeEventListener('load', r)
  }, [])

  // Deep links such as /#contact
  useEffect(() => {
    if (!ready || !location.hash) return
    const el = document.getElementById(location.hash.slice(1))
    if (el) setTimeout(() => el.scrollIntoView(), 100)
  }, [ready])

  return (
    <>
      <a href="#about" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView(); }}>Skip to content</a>
      {showIntro && <StartPage theme={theme} onThemeChange={changeTheme} onDone={onDone} />}
      <Nav ready={ready} theme={theme} onThemeChange={changeTheme} />
      {ready && (
        <div className={showIntro ? 'portfolio-reveal' : undefined}>
          <main id="main">
            <Hero ready={ready} scenePalette={scenePalette} />
            <About theme={theme} />
            <Skills scenePalette={scenePalette} />
            <Projects />
            <Process />
            <Journey />
            <Certificates />
            <Resume />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}
