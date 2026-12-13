import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Section, SectionHead } from '../components/Section'
import { TiltCard } from '../components/TiltCard'
import { AssetImage } from '../components/AssetImage'
import { certificates, type CertKind, type Certificate } from '../data/certificates'
import { ArrowIcon, CloseIcon, DownloadIcon, ExpandIcon } from '../components/Icons'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { backFromOverlay, pushOverlayHistory } from '../lib/overlayHistory'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

const filters: ('All' | CertKind)[] = ['All', 'Course', 'Exam', 'Recognition', 'Participation']
const filterLabel: Record<string, string> = { All: 'All', Course: 'Courses', Exam: 'NPTEL exams', Recognition: 'Recognition', Participation: 'Participation' }

function Lightbox({ list, index, onIndex, onClose }: { list: Certificate[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const reduced = useReducedMotion()
  const c = list[index]
  const [zoom, setZoom] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const historyEntry = useRef(false)
  const go = useCallback((d: number) => { setZoom(false); onIndex((index + d + list.length) % list.length) }, [index, list.length, onIndex])
  const dismiss = useCallback(() => {
    if (historyEntry.current && backFromOverlay('certificate-lightbox')) return
    onClose()
  }, [onClose])

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    historyEntry.current = true
    lockScroll(); closeRef.current?.focus()
    const onPopState = () => {
      if (!historyEntry.current) return
      historyEntry.current = false
      onClose()
    }
    window.addEventListener('popstate', onPopState)
    return () => { window.removeEventListener('popstate', onPopState); unlockScroll(); prev?.focus() }
  }, [onClose])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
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
  }, [dismiss, go])

  const ext = c.original.split('.').pop()
  return (
    createPortal(<motion.div ref={root} role="dialog" aria-modal="true" aria-label={`${c.title} certificate`} data-lenis-prevent
      initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.hover, ease: MOTION_EASE }}
      className="fixed inset-0 z-[170] flex flex-col bg-ink/95 backdrop-blur-md">
      <div className="overlay-toolbar flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 md:px-8">
        <p className="mono-label truncate"><span className="text-mute">{String(index + 1).padStart(2, '0')}</span> / {String(list.length).padStart(2, '0')}</p>
        <div className="flex items-center gap-2">
          <button onClick={() => go(-1)} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line font-mono text-xs hover:border-accent" aria-label="Previous certificate">←</button>
          <button onClick={() => go(1)} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line font-mono text-xs hover:border-accent" aria-label="Next certificate">→</button>
          <button ref={closeRef} onClick={dismiss} className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line px-3 font-mono text-xs uppercase tracking-[0.1em] hover:border-accent hover:text-accent sm:px-4 sm:tracking-[0.14em]"><CloseIcon /> Close</button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-6 overflow-y-auto overscroll-contain p-5 md:p-8 lg:grid-cols-[1fr_340px]">
        <div className={`flex min-h-[40vh] justify-center ${zoom ? 'items-start overflow-auto' : 'items-center'}`}>
          <button onClick={() => setZoom((z) => !z)} aria-label={zoom ? 'Zoom out' : 'Zoom in'} className="group relative" style={{ cursor: zoom ? 'zoom-out' : 'zoom-in' }}>
            <AssetImage key={c.id} src={c.preview} alt={`${c.title}, ${c.type}, issued by ${c.issuer}`} fallbackLabel="Certificate preview unavailable" decoding="async" className={`rounded-lg border border-line bg-document object-contain shadow-document transition-all duration-300 ease-studio ${zoom ? 'max-w-none w-[min(1600px,200vw)]' : 'max-h-[70vh] w-auto max-w-full'}`} />
            <span className="absolute right-3 top-3 rounded-full bg-ink/80 p-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><ExpandIcon /></span>
          </button>
        </div>
        <aside className="space-y-5">
          <p className="mono-label text-mute">{c.type}</p>
          <h3 className="font-display text-3xl font-bold leading-tight">{c.title}</h3>
          <dl className="space-y-3 text-sm">
            <div><dt className="mono-label">Issued by</dt><dd>{c.issuer}</dd></div>
            {c.date && <div><dt className="mono-label">Date</dt><dd>{c.date}</dd></div>}
            <div><dt className="mono-label">Subject</dt><dd>{c.skill}</dd></div>
            {c.detail && <div><dt className="mono-label">Details</dt><dd className="text-paper/75">{c.detail}</dd></div>}
          </dl>
          <div className="flex flex-wrap gap-2 pt-2">
            <a href={c.original} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-button-text">{c.isPdf ? 'Open PDF' : 'Open original'} <ArrowIcon /></a>
            <a href={c.original} download={`${c.id}.${ext}`} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-accent hover:text-accent">Download <DownloadIcon /></a>
            {c.verifyUrl && <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-accent hover:text-accent">{c.verifyLabel} <ArrowIcon /></a>}
          </div>
        </aside>
      </div>
    </motion.div>, document.body)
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
      <SectionHead no="07" label="Professional Credentials" title="Certificates" kicker="Original documents, shown exactly as issued. Each is labelled with what it really is, a completion, an exam result or simply participation. Verification links appear only where the document itself provides one." />

      <div role="group" aria-label="Filter certificates" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${filter === f ? 'border-accent bg-accent text-button-text' : 'border-line text-paper/80 hover:border-accent'}`}>
            {filterLabel[f]} <span className="text-mute">{f === 'All' ? certificates.length : certificates.filter((c) => c.kind === f).length}</span>
          </button>
        ))}
      </div>

      <motion.ul layout={!reduced} className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c, i) => (
            <motion.li key={c.id} layout={!reduced} initial={reduced ? false : { opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, delay: reduced ? 0 : Math.min(i, 6) * 0.04, ease: MOTION_EASE }} className="min-w-0">
              <TiltCard max={4} className="overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-accent/60">
                <button onClick={() => { pushOverlayHistory('certificate-lightbox'); setOpen(i) }} className="block w-full text-left" aria-label={`View certificate: ${c.title}, ${c.issuer}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-document">
                    <motion.div initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }} whileInView={reduced ? undefined : { clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, ease: MOTION_EASE }} className="h-full w-full">
                      <AssetImage src={c.thumb} alt="" fallbackLabel="Certificate image unavailable" loading="lazy" decoding="async" className="h-full w-full object-contain" />
                    </motion.div>
                    <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-paper">{c.type}</span>
                  </div>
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

      <AnimatePresence>{open !== null && <Lightbox key="certificate-lightbox" list={list} index={open} onIndex={setOpen} onClose={close} />}</AnimatePresence>
    </Section>
  )
}
