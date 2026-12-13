import { AnimatePresence } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { projects, type Project } from '../data/projects'
import { SectionHead } from '../components/Section'
import { BrowserMockup } from '../components/BrowserMockup'
import { ProjectVisual } from '../components/ProjectVisual'
import { ProjectModal } from '../components/ProjectModal'
import { ArrowIcon } from '../components/Icons'
import { useReducedMotion } from '../lib/hooks'
import { pushOverlayHistory } from '../lib/overlayHistory'

function Info({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <div>
      <div className="mono-label mb-5 flex items-center gap-3"><span className="text-mute">{p.index}</span><span className="h-px w-10 bg-line" /><span>{p.tagline}</span></div>
      <h3 className="font-display text-project font-bold uppercase leading-[0.98] tracking-tight">{p.title}</h3>
      <p className="mt-5 max-w-lg leading-relaxed text-paper/75">{p.overview}</p>
      <ProjectVisual project={p} />
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
        {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-paper/80">{s}</li>)}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button onClick={onOpen} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-button-text transition-colors hover:bg-accent/90">Case study <ArrowIcon /></button>
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent">GitHub<span className="sr-only"> (opens in new tab)</span></a>
        {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent">Live demo<span className="sr-only"> (opens in new tab)</span></a>}
      </div>
    </div>
  )
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const openProject = useCallback((project: Project) => {
    pushOverlayHistory('project-case-study')
    setOpen(project)
  }, [])
  const closeProject = useCallback(() => setOpen(null), [])

  useEffect(() => {
    if (reduced) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !viewport.current || !track.current) return
      const getDistance = () => {
        const styles = getComputedStyle(viewport.current!)
        const innerWidth = viewport.current!.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)
        return Math.max(0, track.current!.scrollWidth - innerWidth)
      }
      const tween = gsap.to(track.current, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: viewport.current,
          pin: true,
          start: 'top top+=88',
          end: () => `+=${getDistance() * 1.35}`,
          scrub: 0.35,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      return () => tween.scrollTrigger?.kill()
    })
    return () => mm.revert()
  }, [reduced])

  return (
    <section id="projects" aria-label="Projects" className="relative bg-ink-2">
      <div className="site-container pt-24 md:pt-36">
        <SectionHead no="04" label="The Architecture of Ideas" title="Projects" kicker="Three projects, each linked to its real repository. Screenshots come from the projects themselves; where none exists the visual is labelled as an illustration." />
      </div>

      <div ref={viewport} className="site-container project-viewport overflow-hidden pb-12">
        <div ref={track} className="project-track flex flex-col gap-24 md:gap-32 lg:w-max lg:flex-row lg:gap-8">
        {projects.map((p, i) => (
          <div key={p.id} className="project-panel w-full flex-none lg:w-[82vw] lg:max-w-[1240px]">
            <article className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16" aria-label={p.title}>
              <div className={`min-w-0 ${i % 2 ? 'lg:order-2' : ''}`}>
                <BrowserMockup project={p} />
              </div>
              <div className={`min-w-0 ${i % 2 ? 'lg:order-1' : ''}`}>
                <Info p={p} onOpen={() => openProject(p)} />
              </div>
            </article>
          </div>
        ))}
        </div>
      </div>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={closeProject} />}</AnimatePresence>
    </section>
  )
}
