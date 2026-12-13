import { nav, profile } from '../data/profile'
import { scrollToId } from '../lib/scroll'
import { ArrowIcon } from '../components/Icons'

export function Footer() {
  return (
    <footer className="section-tone relative overflow-hidden border-t border-line pt-16">
      <div className="site-container grid gap-10 md:grid-cols-[1fr_auto_auto]">
        <p className="max-w-sm text-paper/70">Think in systems. Build beyond limits.<br /><span className="mono-label normal-case tracking-normal">Software developer · {profile.location}</span></p>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 font-mono text-xs uppercase tracking-[0.12em]">
          {nav.map((n) => (<a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id) }} className="text-mute transition-colors hover:text-accent">{n.label}</a>))}
        </nav>
        <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.12em]">
          {Object.entries(profile.links).map(([k, href]) => (<li key={k}><a href={href} target="_blank" rel="noopener noreferrer" className="text-mute transition-colors hover:text-accent">{k}<span className="sr-only"> (opens in new tab)</span> ↗</a></li>))}
          <li><a href={`mailto:${profile.email}`} className="text-mute transition-colors hover:text-accent">Email</a></li>
        </ul>
      </div>

      <div className="site-container relative z-10 mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line py-6">
        <p className="mono-label">© {new Date().getFullYear()} Anuj Singh. Designed &amp; built by me.</p>
        <button onClick={() => scrollToId('home')} className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] hover:text-accent">Back to top <span className="-rotate-45"><ArrowIcon /></span></button>
      </div>
    </footer>
  )
}
