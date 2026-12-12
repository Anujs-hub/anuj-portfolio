import { useRef } from 'react'
import { useOnScreen } from '../lib/hooks'

export function JabalpurGlobe() {
  const ref = useRef<HTMLElement>(null)
  const visible = useOnScreen(ref, '0px')
  return (
    <figure ref={ref} className="flex items-center gap-6">
      <div role="img" aria-label="Rotating globe illustration marking Jabalpur, India" className="globe-orbit relative h-36 w-36 shrink-0">
        <div aria-hidden className="globe-sphere absolute inset-0 overflow-hidden rounded-full">
          <div className={`globe-grid absolute -inset-[18%] rounded-full ${visible ? 'globe-grid--visible' : ''}`} />
          <span className="globe-marker absolute left-[58%] top-[39%] h-2.5 w-2.5 rounded-full bg-accent" />
        </div>
        <span aria-hidden className="absolute left-[62%] top-[36%] rounded-full bg-ink/90 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper">Jabalpur</span>
      </div>
      <figcaption>
        <p className="mono-label text-mute">Based in</p>
        <p className="mt-1 font-display text-xl font-semibold">Jabalpur, India</p>
        <p className="mt-2 text-sm text-paper/65">ECE undergraduate · PDPM IIITDM Jabalpur</p>
      </figcaption>
    </figure>
  )
}
