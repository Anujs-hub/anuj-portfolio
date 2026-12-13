import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { Section, SectionHead } from '../components/Section'
import { ArrowIcon, DownloadIcon } from '../components/Icons'
import { CloseIcon } from '../components/Icons'
import { TiltCard } from '../components/TiltCard'
import { AssetImage } from '../components/AssetImage'
import { profile } from '../data/profile'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { backFromOverlay, pushOverlayHistory } from '../lib/overlayHistory'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

const facts = [
  ['Education', 'B.Tech, Electronics & Communication Engineering. PDPM IIITDM Jabalpur. CPI 8.2 / 10. Expected May 2028.'],
  ['Technical skills', 'C++, Python, JavaScript, SQL · FastAPI, Flask, SQLAlchemy · Pandas, NumPy, Scikit-learn · Git, GitHub Actions.'],
  ['Projects', 'PolicyPulse, AI-Powered Resume Analyzer, Smart Expense Tracker & Spending Predictor.'],
  ['Highlights', 'Training & Placement Representative · 300+ LeetCode problems · Codeforces 1273.'],
]

function ResumePreviewPortal({ children }: { children: ReactNode }) {
  return createPortal(children, document.body)
}

export function Resume() {
  const [available, setAvailable] = useState(true)
  const [previewOpen, setPreviewOpen] = useState(false)
  const previewTrigger = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const previewDialog = useRef<HTMLDivElement>(null)
  const historyEntry = useRef(false)
  const reduced = useReducedMotion()
  const openPreview = useCallback(() => {
    pushOverlayHistory('resume-preview')
    setPreviewOpen(true)
  }, [])
  const closePreview = useCallback(() => {
    if (historyEntry.current && backFromOverlay('resume-preview')) return
    setPreviewOpen(false)
  }, [])

  useEffect(() => {
    let alive = true
    fetch(profile.resumeUrl, { method: 'HEAD' }).then((r) => { if (alive) setAvailable(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')) }).catch(() => alive && setAvailable(false))
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (!previewOpen) return
    const trigger = previewTrigger.current
    historyEntry.current = true
    lockScroll()
    closeButton.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePreview()
      if (event.key === 'Tab') {
        const focusable = Array.from(previewDialog.current?.querySelectorAll<HTMLElement>('a,button') ?? [])
        const first = focusable[0], last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    const onPopState = () => {
      if (!historyEntry.current) return
      historyEntry.current = false
      setPreviewOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', onPopState)
      unlockScroll()
      trigger?.focus()
    }
  }, [closePreview, previewOpen])

  return (
    <Section id="resume" label="Resume" className="section-tone">
      <SectionHead no="08" label="Professional Profile" title="Résumé" />
      <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <TiltCard className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[20px] border border-line bg-document shadow-document" max={4}>
            <button ref={previewTrigger} type="button" onClick={openPreview} aria-haspopup="dialog" aria-label="Open résumé preview" className="block w-full">
              <AssetImage src="/images/resume-preview.webp" alt="Preview of Anuj Singh's résumé (page 1)" fallbackLabel="Résumé preview unavailable" width={1100} height={1556} loading="lazy" decoding="async" className="block w-full" />
              <span className="sr-only">Open larger preview</span>
            </button>
          </TiltCard>
        </div>

        <div>
          <dl className="space-y-6">
            {facts.map(([k, v]) => (<div key={k} className="border-b border-line pb-6"><dt className="mono-label mb-2 text-mute">{k}</dt><dd className="text-paper/80">{v}</dd></div>))}
          </dl>
          {available ? (
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 font-semibold text-button-text">View résumé <ArrowIcon /><span className="sr-only"> (opens PDF in new tab)</span></a>
              <a href={profile.resumeUrl} download="Anuj_Singh_Resume.pdf" className="inline-flex items-center gap-3 rounded-full border border-line px-7 py-3.5 font-medium hover:border-accent hover:text-accent">Download PDF <DownloadIcon /></a>
            </div>
          ) : (
            <p role="alert" className="mt-10 rounded-2xl border border-accent/50 bg-accent/10 p-5 text-sm">
              The résumé PDF is temporarily unavailable. Please email me at <a className="text-accent underline" href={`mailto:${profile.email}?subject=Resume request`}>{profile.email}</a> and I will send it over.
            </p>
          )}
        </div>
      </div>
      <AnimatePresence>
        {previewOpen && (
          <ResumePreviewPortal>
          <motion.div
            ref={previewDialog}
            role="dialog"
            aria-modal="true"
            aria-label="Résumé preview"
            onMouseDown={(event) => { if (event.target === event.currentTarget) closePreview() }}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : MOTION_DURATION.hover, ease: MOTION_EASE }}
            className="fixed inset-0 z-[180] flex flex-col bg-ink/95 p-4 pt-[max(1rem,env(safe-area-inset-top))] sm:p-8"
          >
            <div className="overlay-toolbar mb-4 flex items-center justify-between gap-4 border-b border-line pb-4">
              <h2 className="font-display text-xl font-bold">Résumé preview</h2>
              <button ref={closeButton} type="button" onClick={closePreview} className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-sm hover:border-accent hover:text-accent">
                <CloseIcon /> Close
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto">
              <AssetImage src="/images/resume-preview.webp" alt="Anuj Singh's résumé, page 1" fallbackLabel="Résumé preview unavailable" width={1100} height={1556} decoding="async" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="mt-4 flex justify-center gap-3">
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-button-text">View PDF <ArrowIcon /></a>
              <a href={profile.resumeUrl} download="Anuj_Singh_Resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 hover:border-accent hover:text-accent">Download <DownloadIcon /></a>
            </div>
          </motion.div>
          </ResumePreviewPortal>
        )}
      </AnimatePresence>
    </Section>
  )
}
