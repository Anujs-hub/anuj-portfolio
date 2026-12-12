# Anuj Singh — Software Developer Portfolio

I’m a third-year B.Tech student in Electronics and Communication Engineering at PDPM IIITDM Jabalpur. This portfolio brings together the software, data, and engineering projects I work on alongside my studies.

**Live site:** [anuj007.vercel.app](https://anuj007.vercel.app)

<p align="center">
  <a href="https://anuj007.vercel.app">
    <img src="public/og-image.png" alt="Anuj Singh portfolio preview" width="100%">
  </a>
</p>

## What’s here

- A cinematic introduction and scroll-driven hero, with a 3D visual that moves from an electronics chip toward code and a network.
- Responsive layouts, dark and light themes, and motion that respects reduced-motion preferences.
- About, Skills, Projects, Process, and Journey sections.
- Certificate previews with a full view, zoom, original-file links, and available verification links.
- A résumé preview, PDF view, and download.
- A contact form backed by a server-side Resend endpoint, with validation and spam protections.

## Built with

- **UI:** React 19, TypeScript, Tailwind CSS 4
- **3D and animation:** Three.js, React Three Fiber, Drei, GSAP with ScrollTrigger, Framer Motion, Lenis
- **Build tooling:** Vite, `@vitejs/plugin-react`, `@tailwindcss/vite`
- **Typography:** Inter and Space Grotesk variable fonts
- **Contact delivery:** Resend REST API from the serverless function

## Project structure

```text
api/
  contact.ts              Resend-powered contact endpoint
public/
  certificates/           Certificate previews, thumbnails, and originals
  docs/                   Résumé PDF
  images/                 Portfolio and résumé imagery
  projects/               Project screenshots
scripts/
  prep_assets.py          Local document asset preparation
src/
  components/             Navigation, 3D scenes, and reusable UI
  data/                   Portfolio content
  lib/                    Contact client, motion, theme, and scrolling helpers
  sections/               Portfolio page sections
  App.tsx
  index.css
  main.tsx
.env.example              Environment variable template
package.json
vite.config.ts
```

## Run locally

Use Node.js **20.19+** or **22.12+** and npm (these meet the Vite version used by this project).

### Windows PowerShell

```powershell
git clone https://github.com/Anujs-hub/anuj-portfolio.git
Set-Location anuj-portfolio
npm install
Copy-Item .env.example .env.local
```

### macOS or Linux

```sh
git clone https://github.com/Anujs-hub/anuj-portfolio.git
cd anuj-portfolio
npm install
cp .env.example .env.local
```

Configure `.env.local` for the contact form before testing email delivery. Keep it local: environment files are ignored by Git.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server at `http://localhost:5173`. The Vite config also serves `/api/contact` locally. |
| `npm run build` | Run TypeScript project checks and create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run Oxlint. |

## Contact form configuration

The form submits to `/api/contact`. The endpoint uses Resend on the server; the API key must never be exposed in frontend code or given a `VITE_` prefix.

Configure these names in the root `.env.local` for local work, or in your Vercel project’s environment-variable settings:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Server-side Resend API key |
| `CONTACT_EMAIL` | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Verified sender address |
| `SEND_ACK` | Optional visitor acknowledgement |

For site metadata and generated sitemap URLs, configure `VITE_SITE_URL`. As an alternative contact provider, the frontend also supports `VITE_FORMSPREE_ID`; when set, it uses Formspree instead of `/api/contact`.

The contact endpoint validates requests and includes a honeypot, a minimum fill-time check, and per-instance rate limiting. The form only reports success after the selected provider confirms delivery.

## Deploy on Vercel

1. Import `Anujs-hub/anuj-portfolio` into Vercel; the project uses Vite and Vercel’s `api/` serverless-function convention.
2. Set the contact environment variables above in the Vercel project settings. Set `VITE_SITE_URL` to the deployed portfolio URL if you want the generated site metadata and sitemap to use it.
3. Deploy, then submit a test message and confirm it arrives at the configured inbox.

## Author

**Anuj Singh** · [GitHub profile](https://github.com/Anujs-hub)

Thanks for taking a look. If you’d like to discuss a project or collaboration, the contact section is the best way to reach me.
