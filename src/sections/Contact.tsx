import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Chars } from '../components/Reveal'
import { CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, CodeIcon, TrophyIcon, ArrowIcon } from '../components/Icons'
import { JabalpurGlobe } from '../components/JabalpurGlobe'
import { profile } from '../data/profile'
import { EMAIL_RE } from '../lib/format'
import { submitContact, type SubmitResult } from '../lib/contact'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

const SUCCESS = 'Your message has been delivered successfully. Thank you for reaching out. I’ll get back to you soon.'
const DELIVERY_ERRORS: Record<Extract<SubmitResult, { ok: false }>['reason'], string> = {
  network: 'Could not reach the contact service. Check your connection and try again, or contact me at',
  server: 'Email delivery could not be confirmed. Please try again later or contact me at',
  rate: 'Too many messages were sent recently. Please wait a few minutes before trying again.',
  invalid: 'The server could not accept some of these details. Please review the form and try again.',
  timeout: 'The request timed out, so delivery could not be confirmed. Check your inbox before retrying.',
}
const MIN_FILL_MS = 2500

type Values = { name: string; email: string; subject: string; message: string; company: string; purpose: string; website: string }
type Errors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>
const empty: Values = { name: '', email: '', subject: '', message: '', company: '', purpose: '', website: '' }

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look valid.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  return e
}

const socials = [
  { label: 'LinkedIn', href: profile.links.linkedin, icon: <LinkedinIcon /> },
  { label: 'GitHub', href: profile.links.github, icon: <GithubIcon /> },
  { label: 'LeetCode', href: profile.links.leetcode, icon: <CodeIcon /> },
  { label: 'Codeforces', href: profile.links.codeforces, icon: <TrophyIcon /> },
]

function Field({ id, label, required, error, children, reduced }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode; reduced: boolean }) {
  return (
    <div className="group relative">
      <label htmlFor={id} className="mono-label mb-2 block transition-colors group-focus-within:text-accent">{label}{required && <span className="text-accent"> *</span>}</label>
      {children}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-studio group-focus-within:scale-x-100" style={{ bottom: error ? '1.6rem' : 0 }} />
      <AnimatePresence>{error && <motion.p id={`${id}-err`} initial={reduced ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.hover, ease: MOTION_EASE }} className="mt-1.5 text-sm text-status-error">{error}</motion.p>}</AnimatePresence>
    </div>
  )
}

const input = 'w-full min-w-0 border-0 border-b border-line bg-transparent px-0 py-3 text-lg text-paper placeholder:text-mute focus:outline-none disabled:cursor-wait disabled:opacity-60'

export function Contact() {
  const reduced = useReducedMotion()
  const [v, setV] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorReason, setErrorReason] = useState<Extract<SubmitResult, { ok: false }>['reason'] | null>(null)
  const [submissionNotice, setSubmissionNotice] = useState('')
  const [copied, setCopied] = useState(false)
  const started = useRef(0)
  const inflight = useRef(false)
  useEffect(() => { started.current = Date.now() }, [])
  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }))
    if (errors[k as keyof Errors]) setErrors((p) => ({ ...p, [k]: undefined }))
    if (status !== 'sending') {
      setStatus('idle')
      setErrorReason(null)
      setSubmissionNotice('')
    }
  }
  const blur = (k: keyof Errors) => () => { const e = validate(v)[k]; setErrors((p) => ({ ...p, [k]: e })) }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (inflight.current) return // prevent accidental repeat submissions
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus('idle')
      setErrorReason(null)
      setSubmissionNotice('')
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    if (Date.now() - started.current < MIN_FILL_MS) {
      setStatus('idle')
      setSubmissionNotice('Please wait a moment before sending your message.')
      return
    }
    inflight.current = true
    setSubmissionNotice('')
    setErrorReason(null)
    setStatus('sending')
    try {
      const res = await submitContact({ ...v, name: v.name.trim(), email: v.email.trim(), subject: v.subject.trim(), message: v.message.trim(), startedAt: started.current })
      if (!res.ok) {
        setErrorReason(res.reason)
        setStatus('error')
        return
      }
      setErrors({})
      setStatus('success')
      setV(empty)
      started.current = Date.now()
    } catch (error) {
      console.error('[contact] unexpected submission failure', error)
      setErrorReason('server')
      setStatus('error')
    } finally {
      inflight.current = false
    }
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email) } catch {
      const t = document.createElement('textarea'); t.value = profile.email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setCopied(true); setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" aria-label="Contact" className="relative overflow-hidden">
      <div aria-hidden className="grid-bg contact-grid-mask absolute inset-0 opacity-25" />
      <div className="site-container section-space relative">
        <div className="mono-label mb-6 flex items-center gap-4"><span className="text-mute">09</span><span className="h-px w-12 bg-line" /><span>Contact</span></div>
        <h2 className="font-display text-hero font-bold uppercase leading-[0.94] tracking-tight">
          <Chars text="Have an idea?" /><br /><Chars text="Let’s build it." delay={0.2} />
        </h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.25fr_0.75fr]">
          <form onSubmit={submit} noValidate aria-label="Contact form" aria-busy={status === 'sending'} className="min-w-0 space-y-8 rounded-3xl border border-line bg-ink/70 p-6 backdrop-blur-md md:p-10">
            {/* honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>Website<input type="text" tabIndex={-1} autoComplete="off" disabled={status === 'sending'} value={v.website} onChange={set('website')} /></label>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <Field id="f-name" label="Full name" required error={errors.name} reduced={reduced}>
                <input id="f-name" name="name" autoComplete="name" required disabled={status === 'sending'} className={input} value={v.name} onChange={set('name')} onBlur={blur('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'f-name-err' : undefined} maxLength={120} />
              </Field>
              <Field id="f-email" label="Email address" required error={errors.email} reduced={reduced}>
                <input id="f-email" name="email" type="email" autoComplete="email" required disabled={status === 'sending'} className={input} value={v.email} onChange={set('email')} onBlur={blur('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'f-email-err' : undefined} maxLength={200} />
              </Field>
            </div>
            <Field id="f-subject" label="Subject" required error={errors.subject} reduced={reduced}>
              <input id="f-subject" name="subject" required disabled={status === 'sending'} className={input} value={v.subject} onChange={set('subject')} onBlur={blur('subject')} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'f-subject-err' : undefined} maxLength={150} />
            </Field>
            <div className="grid gap-8 md:grid-cols-2">
                <Field id="f-company" label="Company (optional)" reduced={reduced}><input id="f-company" name="company" autoComplete="organization" disabled={status === 'sending'} className={input} value={v.company} onChange={set('company')} maxLength={150} /></Field>
                <Field id="f-purpose" label="Purpose (optional)" reduced={reduced}>
                <select id="f-purpose" name="purpose" disabled={status === 'sending'} className={`${input} appearance-none`} value={v.purpose} onChange={set('purpose')}>
                  <option value="" className="bg-ink">Select…</option>
                  {['Job opportunity', 'Internship', 'Project collaboration', 'Freelance work', 'Just saying hello'].map((o) => <option key={o} value={o} className="bg-ink">{o}</option>)}
                </select>
              </Field>
            </div>
            <Field id="f-message" label="Message" required error={errors.message} reduced={reduced}>
              <textarea id="f-message" name="message" rows={5} required disabled={status === 'sending'} className={`${input} resize-y`} value={v.message} onChange={set('message')} onBlur={blur('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'f-message-err' : undefined} maxLength={5000} />
            </Field>

            <div className="flex flex-wrap items-center gap-6">
              <button type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'} className="relative inline-flex min-w-48 items-center justify-center gap-3 overflow-hidden rounded-full bg-accent px-9 py-4 font-semibold text-button-text transition-opacity disabled:cursor-wait disabled:opacity-80">
                {status === 'sending' ? (<><span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-button-text/30 border-t-button-text" />Sending…</>) : (<>Send message <ArrowIcon /></>)}
              </button>
              <div aria-atomic="true" className="min-h-6 min-w-0 max-w-md text-sm">
                <AnimatePresence mode="wait">
                  {status === 'sending' && <motion.p key="sending" role="status" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.hover }} className="text-mute">Sending your message…</motion.p>}
                  {status === 'success' && <motion.p key="ok" role="status" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.hover, ease: MOTION_EASE }} className="flex gap-3 text-status-success"><span className="mt-0.5 shrink-0"><CheckIcon /></span>{SUCCESS}</motion.p>}
                  {status === 'error' && errorReason && <motion.p key="err" role="alert" initial={reduced ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.hover, ease: MOTION_EASE }} className="text-status-error">{DELIVERY_ERRORS[errorReason]}{(errorReason === 'network' || errorReason === 'server') && <> <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a></>}</motion.p>}
                  {status === 'idle' && submissionNotice && <motion.p key="notice" role="status" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : MOTION_DURATION.hover }} className="text-mute">{submissionNotice}</motion.p>}
                </AnimatePresence>
              </div>
            </div>
          </form>

          <aside className="space-y-10 lg:pt-6">
            <JabalpurGlobe />
            <div>
              <p className="mono-label mb-3 text-mute">Email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="whitespace-nowrap font-display text-[clamp(0.875rem,4.2vw,1.5rem)] font-semibold hover:text-accent">{profile.email}</a>
                <button onClick={copy} aria-label="Copy email address" className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] hover:border-accent hover:text-accent">
                  {copied ? <><CheckIcon /> Copied</> : <><CopyIcon /> Copy</>}
                </button>
              </div>
              <p role="status" className="sr-only">{copied ? 'Email address copied to clipboard' : ''}</p>
            </div>
            <div>
              <p className="mono-label mb-4 text-mute">Elsewhere</p>
              <ul className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line bg-ink/60 px-4 py-4 transition-colors hover:border-accent hover:text-accent">
                      {s.icon}<span className="text-sm">{s.label}</span><span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mono-label normal-case leading-relaxed tracking-normal">Open to internships, collaborations and conversations about building useful software.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
