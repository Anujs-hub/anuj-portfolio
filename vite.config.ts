import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import type { IncomingMessage, ServerResponse } from 'node:http'

/** Replaces %SITE_URL% in index.html and emits sitemap.xml when VITE_SITE_URL is set. */
function siteMeta(siteUrl: string): Plugin {
  const base = siteUrl.replace(/\/$/, '')
  return {
    name: 'site-meta',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', base),
    generateBundle() {
      if (!base) return
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`,
      })
    },
  }
}

/** Serves /api/contact during `npm run dev` so the real handler is exercised locally. */
function devApi(env: Record<string, string>): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      Object.assign(process.env, env)
      server.middlewares.use('/api/contact', async (req: IncomingMessage, res: ServerResponse) => {
        const chunks: Buffer[] = []
        for await (const c of req) chunks.push(c as Buffer)
        const raw = Buffer.concat(chunks).toString('utf8')
        try {
          ;(req as IncomingMessage & { body?: unknown }).body = raw ? JSON.parse(raw) : {}
        } catch {
          ;(req as IncomingMessage & { body?: unknown }).body = undefined
        }
        const mod = await server.ssrLoadModule('/api/contact.ts')
        await (mod.default as (a: IncomingMessage, b: ServerResponse) => Promise<void>)(req, res)
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), siteMeta(env.VITE_SITE_URL ?? ''), devApi(env)],
    build: {
      chunkSizeWarningLimit: 1100,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/three/')) return 'three'
            if (id.includes('@react-three')) return 'r3f'
            if (id.includes('gsap')) return 'gsap'
            if (id.includes('framer-motion') || id.includes('/motion-')) return 'motion'
          },
        },
      },
    },
  }
})
