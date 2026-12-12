export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  company?: string
  purpose?: string
  /** honeypot: real visitors never fill this */
  website?: string
  /** form render time, used as a bot timing check on the server */
  startedAt: number
}

export type SubmitResult = { ok: true } | { ok: false; reason: 'network' | 'server' | 'rate' | 'invalid' | 'timeout' }

const REQUEST_TIMEOUT_MS = 20_000

/**
 * Sends the message. Uses /api/contact (serverless + Resend) by default, or Formspree when
 * VITE_FORMSPREE_ID is set. Resolves ok:true ONLY when the provider confirms success.
 */
export async function submitContact(p: ContactPayload): Promise<SubmitResult> {
  const formspree = import.meta.env.VITE_FORMSPREE_ID as string | undefined
  const controller = new AbortController()
  let timedOut = false
  const timeout = window.setTimeout(() => {
    timedOut = true
    controller.abort()
  }, REQUEST_TIMEOUT_MS)

  try {
    const res = formspree
      ? await fetch(`https://formspree.io/f/${formspree}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: p.name, email: p.email, subject: `New Portfolio Contact — ${p.subject}`, message: p.message, company: p.company, purpose: p.purpose, _gotcha: p.website }),
          signal: controller.signal,
        })
      : await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p), signal: controller.signal })
    if (res.ok) {
      if (!formspree) {
        const data = (await res.json().catch(() => null)) as { ok?: boolean } | null
        if (!data?.ok) return { ok: false, reason: 'server' }
      }
      return { ok: true }
    }
    if (res.status === 429) return { ok: false, reason: 'rate' }
    if (res.status === 400 || res.status === 422) return { ok: false, reason: 'invalid' }
    return { ok: false, reason: 'server' }
  } catch {
    return { ok: false, reason: timedOut ? 'timeout' : 'network' }
  } finally {
    window.clearTimeout(timeout)
  }
}
