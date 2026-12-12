import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section, SectionHead } from '../components/Section'
import { TiltCard } from '../components/TiltCard'
import { certificates, type CertKind, type Certificate } from '../data/certificates'
import { ArrowIcon, CloseIcon } from '../components/Icons'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

const filters: ('All' | CertKind)[] = ['All', 'Course', 'Exam', 'Recognition', 'Participation']
const filterLabel: Record<string, string> = { All: 'All', Course: 'Courses', Exam: 'NPTEL exams', Recognition: 'Recognition', Participation: 'Participation' }

function CredentialArt({ certificate, className = '' }: { certificate: Certificate; className?: string }) {
  const mark = certificate.issuer.split(/\s+/).map((part) => part[0]).join('').slice(0, 3)
  return (
    <div aria-hidden="true" className={`flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-ink ${className}`}>
      <div className="flex aspect-[0.78] h-[82%] flex-col items-center justify-center border border-line bg-ink-2 p-5 text-center">
        <span className="font-display text-4xl font-bold">{mark}</span>
        <span className="mx-auto mt-4 h-px w-2/3 bg-line" />
        <span className="mono-label mt-4 text-mute">Private document</span>
        <span className="mt-2 text-sm text-paper">{certificate.type}</span>
      </div>
    </div>
  )
}

function Lightbox({ list, index, onIndex, onClose }: { list: Certificate[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const reduced = useReducedMotion()
  const c = list[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const go = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex])

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    lockScroll(); closeRef.current?.focus()
    return () => { unlockScroll(); prev?.focus() }
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Tab') {
        const f = Array.from(root.current?.querySelectorAll<HTMLElement>('a,button') ?? [])
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  return (
    <motion.div ref={root} role="dialog" aria-modal="true" aria-label={`${c.title} certificate`} data-lenis-prevent
      initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.hover, ease: MOTION_EASE }}
      className="fixed inset-0 z-[170] flex flex-col bg-ink/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 md:px-8">
        <p className="mono-label truncate"><span className="text-mute">{String(index + 1).padStart(2, '0')}</span> / {String(list.length).padStart(2, '0')}</p>
        <div className="flex items-center gap-2">
          <button onClick={() => go(-1)} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs hover:border-accent" aria-label="Previous certificate">←</button>
          <button onClick={() => go(1)} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs hover:border-accent" aria-label="Next certificate">→</button>
          <button ref={closeRef} onClick={onClose} className="flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] hover:border-accent hover:text-accent"><CloseIcon /> Close</button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-6 overflow-y-auto overscroll-contain p-5 md:p-8 lg:grid-cols-[1fr_340px]">
        <div className="flex min-h-[40vh] items-center justify-center">
          <CredentialArt certificate={c} className="max-w-3xl rounded-lg border border-line" />
        </div>
        <aside className="space-y-5">
          <p className="text-sm text-mute">The original scan is kept private and is not published here.</p>
          <p className="mono-label text-mute">{c.type}</p>
          <h3 className="font-display text-3xl font-bold leading-tight">{c.title}</h3>
          <dl className="space-y-3 text-sm">
            <div><dt className="mono-label">Issued by</dt><dd>{c.issuer}</dd></div>
            {c.date && <div><dt className="mono-label">Date</dt><dd>{c.date}</dd></div>}
            <div><dt className="mono-label">Subject</dt><dd>{c.skill}</dd></div>
            {c.detail && <div><dt className="mono-label">Details</dt><dd className="text-paper/75">{c.detail}</dd></div>}
          </dl>
        </aside>
      </div>
    </motion.div>
  )
}

export function Certificates() {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [open, setOpen] = useState<number | null>(null)
  const list = filter === 'All' ? certificates : certificates.filter((c) => c.kind === filter)
  const close = useCallback(() => setOpen(null), [])

  return (
    <Section id="certificates" label="Certificates">
      <SectionHead no="07" label="Professional Credentials" title="Certificates" kicker="Each credential is labelled as a completion, exam result, recognition or participation. Document scans and verification identifiers are kept private." />

      <div role="group" aria-label="Filter certificates" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${filter === f ? 'border-accent bg-accent text-button-text' : 'border-line text-paper/80 hover:border-accent'}`}>
            {filterLabel[f]} <span className="text-mute">{f === 'All' ? certificates.length : certificates.filter((c) => c.kind === f).length}</span>
          </button>
        ))}
      </div>

      <motion.ul layout={!reduced} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c, i) => (
            <motion.li key={c.id} layout={!reduced} initial={reduced ? false : { opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, delay: reduced ? 0 : Math.min(i, 6) * 0.04, ease: MOTION_EASE }}>
              <TiltCard max={4} className="overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-accent/60">
                <button onClick={() => setOpen(i)} className="block w-full text-left" aria-label={`View certificate: ${c.title}, ${c.issuer}`}>
                  <CredentialArt certificate={c} />
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold leading-tight">{c.title}</h3>
                    <p className="mt-1 text-sm text-paper/70">{c.issuer}</p>
                    <div className="mono-label mt-4 flex items-center justify-between gap-3">
                      <span className="truncate">{c.skill}{c.date ? ` · ${c.date}` : ''}</span>
                      <span className="flex shrink-0 items-center gap-1 text-accent">View <ArrowIcon /></span>
                    </div>
                  </div>
                </button>
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>{open !== null && <Lightbox list={list} index={open} onIndex={setOpen} onClose={close} />}</AnimatePresence>
    </Section>
  )
}
