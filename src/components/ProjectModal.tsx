import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import type { Project } from '../data/projects'
import { IllustrativeVisual } from './IllustrativeVisual'
import { AssetImage } from './AssetImage'
import { ArrowIcon, CloseIcon } from './Icons'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { backFromOverlay } from '../lib/overlayHistory'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0)
  const reduced = useReducedMotion()
  const historyEntry = useRef(false)

  const dismiss = useCallback(() => {
    if (historyEntry.current && backFromOverlay('project-case-study')) return
    onClose()
  }, [onClose])

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    historyEntry.current = true
    lockScroll()
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
      if (e.key === 'Tab') {
        const f = Array.from(root.current?.querySelectorAll<HTMLElement>('a,button') ?? [])
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    const onPopState = () => {
      if (!historyEntry.current) return
      historyEntry.current = false
      onClose()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', onPopState)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('popstate', onPopState); unlockScroll(); prev?.focus() }
  }, [dismiss, onClose])

  const img = project.images[k]
  return (
    createPortal(<motion.div
      ref={root} role="dialog" aria-modal="true" aria-label={`${project.title} case study`} data-lenis-prevent
      initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)' }} animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0)' }} exit={reduced ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0)' }}
      transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, ease: MOTION_EASE }}
      className="fixed inset-0 z-[160] overflow-y-auto overscroll-contain bg-ink"
    >
      <div className="grid-bg pointer-events-none fixed inset-0 opacity-30" aria-hidden />
      <div className="site-container site-container--narrow pb-24 pt-6">
        <div className="overlay-toolbar -mx-6 flex items-center justify-between border-b border-line bg-ink/95 px-4 backdrop-blur md:-mx-10 md:px-10">
          <span className="mono-label"><span className="text-mute">{project.index}</span> / Case study</span>
          <button ref={closeRef} onClick={dismiss} className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line px-4 font-mono text-xs uppercase tracking-[0.14em] hover:border-accent hover:text-accent"><CloseIcon /> Close</button>
        </div>

        <header className="py-14">
          <p className="mono-label text-mute">{project.tagline}</p>
          <h2 className="mt-3 font-display text-section font-bold uppercase leading-[0.95] tracking-tight">{project.title}</h2>
          <p className="mt-6 max-w-3xl text-lg text-paper/75">{project.overview}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-button-text">GitHub repository <ArrowIcon /></a>
            {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium hover:border-accent hover:text-accent">Live demo <ArrowIcon /></a>}
          </div>
        </header>

        <figure className="overflow-hidden rounded-2xl border border-line bg-ink-2">
          <div className="aspect-[16/10] bg-ink">
            {project.illustrative || !img ? <IllustrativeVisual /> : <AssetImage src={img.src} alt={img.alt} fallbackLabel="Screenshot unavailable" decoding="async" className="h-full w-full object-cover object-top" />}
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-3 pl-5">
            <span className="mono-label">{project.illustrative ? 'Illustrative visual · not a screenshot' : `Screenshot · ${img?.caption}`}</span>
            <span className="flex gap-1">
              {project.images.map((im, i) => (
                <button key={im.src} onClick={() => setK(i)} aria-pressed={k === i} className={`rounded-full px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] ${k === i ? 'bg-accent text-button-text' : 'text-mute hover:text-paper'}`}>{im.caption}</button>
              ))}
            </span>
          </figcaption>
        </figure>

        <div className="mt-16 grid gap-14 md:grid-cols-2">
          <section><h3 className="mono-label mb-4 text-mute">Problem</h3><p className="leading-relaxed text-paper/80">{project.problem}</p></section>
          <section><h3 className="mono-label mb-4 text-mute">Solution</h3><p className="leading-relaxed text-paper/80">{project.solution}</p></section>
          <section><h3 className="mono-label mb-4 text-mute">My contribution</h3>
            <ul className="space-y-3 text-paper/80">{project.contribution.map((c) => <li key={c} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line" />{c}</li>)}</ul></section>
          <section><h3 className="mono-label mb-4 text-mute">Important features</h3>
            <ul className="space-y-3 text-paper/80">{project.features.map((c) => <li key={c} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-paper/40" />{c}</li>)}</ul></section>
        </div>

        <section className="mt-14"><h3 className="mono-label mb-4 text-mute">Technology stack</h3>
          <ul className="flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="rounded-full border border-line px-4 py-1.5 font-mono text-xs">{s}</li>)}</ul></section>
        {project.note && <p className="mono-label mt-12 max-w-3xl normal-case leading-relaxed tracking-normal">{project.note}</p>}
      </div>
    </motion.div>, document.body)
  )
}
