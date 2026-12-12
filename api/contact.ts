/**
 * POST /api/contact: server-side contact endpoint (Vercel serverless function; also run by `npm run dev`).
 * Sends mail through Resend's REST API. Secrets live only in environment variables.
 *
 *   RESEND_API_KEY       private API key from resend.com
 *   CONTACT_EMAIL        inbox that receives messages
 *   CONTACT_FROM_EMAIL   verified sender, e.g. "Portfolio <contact@yourdomain.com>"
 *   SEND_ACK=true        (optional) also email the visitor an acknowledgement
 */
import type { IncomingMessage, ServerResponse } from 'node:http'

type Req = IncomingMessage & { body?: unknown }

const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 5
const MIN_FILL_MS = 2500

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
/** Strip CR/LF and control characters: no header injection through user input. */
// oxlint-disable-next-line no-control-regex -- intentionally strips control characters
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim()

function send(res: ServerResponse, status: number, body: Record<string, unknown>) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

function clientIp(req: Req): string {
  const xf = req.headers['x-forwarded-for']
  const first = (Array.isArray(xf) ? xf[0] : xf)?.split(',')[0]?.trim()
  return first || req.socket?.remoteAddress || 'unknown'
}

function limited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_HITS) { hits.set(ip, recent); return true }
  recent.push(now); hits.set(ip, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k)
  return false
}

async function readBody(req: Req): Promise<unknown> {
  if (req.body !== undefined) return typeof req.body === 'string' ? safeParse(req.body) : req.body
  const chunks: Buffer[] = []
  let size = 0
  for await (const c of req) { size += (c as Buffer).length; if (size > 20_000) return undefined; chunks.push(c as Buffer) }
  return safeParse(Buffer.concat(chunks).toString('utf8'))
}
function safeParse(s: string): unknown { try { return JSON.parse(s) } catch { return undefined } }

async function resend(key: string, payload: Record<string, unknown>): Promise<boolean> {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!r.ok) console.error('[contact] Resend error', r.status, await r.text().catch(() => ''))
  return r.ok
}

export default async function handler(req: Req, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { ok: false, error: 'method_not_allowed' }) }

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_EMAIL, from = process.env.CONTACT_FROM_EMAIL
  if (!key || !to || !from) {
    console.error('[contact] Missing RESEND_API_KEY, CONTACT_EMAIL or CONTACT_FROM_EMAIL')
    return send(res, 503, { ok: false, error: 'not_configured' })
  }

  const body = (await readBody(req)) as Record<string, unknown> | undefined
  if (!body || typeof body !== 'object') return send(res, 400, { ok: false, error: 'invalid_body' })

  const str = (k: string, max: number) => (typeof body[k] === 'string' ? (body[k] as string).slice(0, max) : '')

  // Honeypot and timing check: pretend success so bots learn nothing, but send nothing.
  const startedAt = Number(body.startedAt)
  if (str('website', 200) || (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS)) return send(res, 200, { ok: true })

  if (limited(clientIp(req))) return send(res, 429, { ok: false, error: 'rate_limited' })

  const name = oneLine(str('name', 120)), email = oneLine(str('email', 200)), subject = oneLine(str('subject', 150))
  const company = oneLine(str('company', 150)), purpose = oneLine(str('purpose', 60))
  const message = str('message', 5000).replace(/\r\n/g, '\n').trim()

  if (name.length < 2 || subject.length < 3 || message.length < 10 || !EMAIL_RE.test(email)) return send(res, 400, { ok: false, error: 'validation' })

  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'long' })
  const rows: [string, string][] = [['Name', name], ['Email', email], ['Subject', subject], ...(company ? ([['Company', company]] as [string, string][]) : []), ...(purpose ? ([['Purpose', purpose]] as [string, string][]) : []), ['Received', when]]
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${message}\n`
  const html = `<div style="font-family:system-ui,sans-serif;max-width:640px"><h2 style="margin:0 0 12px">New portfolio contact</h2><table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#666"><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table><h3 style="margin:20px 0 6px">Message</h3><div style="white-space:pre-wrap;border-left:3px solid #F07842;padding:4px 12px">${esc(message)}</div></div>`

  const ok = await resend(key, { from, to: [to], reply_to: email, subject: `New Portfolio Contact — ${subject}`, text, html }).catch((e) => { console.error('[contact] send failed', e); return false })
  if (!ok) return send(res, 502, { ok: false, error: 'delivery_failed' })

  if (process.env.SEND_ACK === 'true') {
    void resend(key, {
      from, to: [email], subject: 'Thanks for reaching out — Anuj Singh',
      text: `Hi ${name},\n\nThanks for your message. I've received it and will get back to you soon.\n\n— Anuj Singh\n`,
    }).catch(() => false)
  }
  return send(res, 200, { ok: true })
}
