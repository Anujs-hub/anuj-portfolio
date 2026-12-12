import type { ReactNode } from 'react'
import { Chars } from './Reveal'

export function SectionHead({ no, label, title, kicker }: { no: string; label: string; title: string; kicker?: ReactNode }) {
  return (
    <header className="mb-14 md:mb-20">
      <div className="mono-label mb-5 flex items-center gap-4">
        <span className="text-mute">{no}</span>
        <span className="h-px w-12 bg-line" />
        <span>{label}</span>
      </div>
      <h2 className="font-display text-section font-bold uppercase leading-[0.95] tracking-tight">
        <Chars text={title} />
      </h2>
      {kicker && <p className="mt-6 max-w-2xl text-base text-paper/70 md:text-lg">{kicker}</p>}
    </header>
  )
}

export function Section({ id, label, children, className = '' }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-label={label} className={`site-container section-grid section-space relative ${className}`}>
      {children}
    </section>
  )
}
