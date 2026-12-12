# Anuj Singh — Software Developer Portfolio

Responsive portfolio built with **React 19 · Vite · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber · GSAP + ScrollTrigger · Framer Motion · Lenis**. The hero's single 3D particle system morphs from an electronics chip into code and a neural network as you scroll. A static SVG fallback keeps the story visible when WebGL is unavailable.

```
npm install
npm run dev        # http://localhost:5173  (also serves /api/contact)
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Folder structure

```
api/contact.ts            Serverless contact endpoint (Resend). Runs on Vercel and in `npm run dev`
src/data/                 Verified content: profile, projects, skills, journey, certificates
src/sections/             Hero, About, Skills, Projects, Process, Journey, Certificates, Resume, Contact, Footer
src/components/           Start page, Nav, Reveal, project concept visuals, and lazy 3D scenes
src/lib/                  Smooth scroll (Lenis+GSAP), hooks, contact client
public/images/            Portrait cut-out (transparent WebP)
public/projects/          Real project screenshots
scripts/prep_assets.py    Copies source documents into the ignored local-only `.private-local/` folder
```

To change content, edit the files in `src/data/`. Nothing is hard-coded in components.

## Contact form: email setup (required before it works)

The form posts to `/api/contact`, which sends mail **server-side** through [Resend](https://resend.com). No key ever reaches the browser. The form shows "delivered successfully" **only** after Resend confirms; if the server is not configured it shows the error message instead.

1. **Create a Resend account** (free tier is enough) → *API Keys* → *Create API Key*.
2. **Pick the sender.**
   - Quick test: `onboarding@resend.dev` can only deliver to the email you signed up with.
   - Production: *Domains → Add domain*, add the DNS records Resend shows, wait for "Verified", then use e.g. `Portfolio <contact@yourdomain.com>`.
3. **Set environment variables** (see `.env.example`):

   | Variable | Value |
   |---|---|
   | `RESEND_API_KEY` | your private key (`re_...`) |
   | `CONTACT_EMAIL` | the inbox that receives messages, e.g. `anujs784001@gmail.com` |
   | `CONTACT_FROM_EMAIL` | verified sender, e.g. `Portfolio <contact@yourdomain.com>` |
   | `SEND_ACK` | optional, `true` to email visitors an acknowledgement |

   Locally: copy `.env.example` to `.env` and fill it in (never commit it). On Vercel: *Project → Settings → Environment Variables*, then redeploy.
4. **Test real delivery.** Run `npm run dev`, submit the form, check your inbox (and spam). The email subject is `New Portfolio Contact — <subject>` and **Reply** goes straight to the visitor.

### Security built in
Server-side validation (never trusts the browser), honeypot field, minimum-fill-time check, per-IP rate limit (5 per 10 min), CR/LF stripped from subject/name (no header injection), HTML-escaped body, 20 KB body cap, secrets only in server env.
Note: the rate limiter is in-memory per serverless instance. For stricter limits add Upstash/Vercel KV.

### Troubleshooting
| Symptom | Cause / fix |
|---|---|
| Error message right away, server log says `Missing RESEND_API_KEY…` | Env vars not set (or not redeployed). |
| Server log `Resend error 403/422` | Sender domain not verified, or `onboarding@resend.dev` used with a recipient other than your Resend account email. |
| Success shown but nothing arrives | Check spam; check Resend dashboard → *Emails* for the delivery status. |
| `429` / error after many tests | Rate limit; wait 10 minutes. |
| 404 on `/api/contact` after deploy | Host has no serverless functions (e.g. GitHub Pages). Use the Formspree option below. |

### No serverless backend? Use Formspree instead
Create a form at formspree.io, then set `VITE_FORMSPREE_ID=<id>` at build time. The same UI posts there and still shows success only on a confirmed 2xx.

## Deploy (Vercel, recommended)
1. Push this folder to GitHub → *Import Project* on vercel.com (framework auto-detected: Vite; `api/` is picked up automatically).
2. Add the environment variables above, plus `VITE_SITE_URL=https://your-domain` (used for Open Graph URLs, `sitemap.xml`, `robots.txt`).
3. Deploy, then run the email test above on the live URL.

## Content notes
- **Screenshots:** PolicyPulse images come from a local run of the repo; Resume Analyzer images come from that repo's own `images/` folder. The Expense Tracker's screenshot slot and case study use an abstract illustration, clearly labelled "not a screenshot". The small CSS 3D project visuals are concepts, not screenshots of the applications.
- **Certificates** are listed by title, issuer, and type. Scans, verification identifiers, and QR codes are not published.
- **Résumé** details are summarized on the page. A full copy can be requested by email; the source document and preview are kept out of the public build.
- **TypeScript** is listed as a skill because this portfolio is written in it; it is not on the résumé.
- The résumé phone number is intentionally **not** shown on the website.

## Final validation
- [x] `npm run build` passes; the Vite page loads. The browser reports a Three.js `Clock` deprecation warning, but no app runtime errors were observed.
- [x] Intro animation, manual Continue and Escape; navigation and keyboard-operated mobile menu.
- [x] Hero SVG fallback progresses through chip, code and network states; reduced-motion mode remains usable.
- [x] Skill categories and readable list; reduced-motion behavior checked. The 3D canvas needs WebGL for visual verification.
- [x] Project track reaches its final panel on desktop, stacks vertically on mobile, and keeps the page free of horizontal overflow; case studies and project links remain available.
- [x] Journey, résumé summary/request link, certificate filters/details dialog and keyboard controls checked.
- [x] Contact field validation and error UI checked; no real message was sent.
- [x] Reduced-motion behavior and responsive layouts checked.
- [ ] Configure Resend environment variables or a Formspree ID before expecting real contact-message delivery.
- [ ] Visually verify rendered 3D scenes in a WebGL-capable browser; their non-WebGL fallbacks were checked.
