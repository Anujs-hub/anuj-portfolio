import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Section, SectionHead } from '../components/Section'
import { journey } from '../data/journey'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

const kindLabel = { education: 'Education', learning: 'Learning', recognition: 'Recognition' } as const

export function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <Section id="journey" label="Journey" className="section-tone">
      <SectionHead no="06" label="Education & Achievements" title="Journey" kicker="Only dated, document-backed milestones appear here. The timeline draws itself as you scroll." />
      <ol ref={ref} className="relative mx-auto max-w-5xl">
        <span aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2" />
        <motion.span aria-hidden style={{ scaleY: reduced ? 1 : draw }} className="absolute bottom-0 left-4 top-0 w-px origin-top bg-accent md:left-1/2" />
        {journey.map((m, i) => {
          const right = i % 2 === 1
          return (
            <motion.li
              key={m.title}
              initial={reduced ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12% 0px' }}
              transition={{ duration: reduced ? 0 : MOTION_DURATION.reveal, ease: MOTION_EASE }}
              className={`relative mb-12 pl-12 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}
            >
              <span aria-hidden className={`absolute left-[10px] top-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-ink md:top-3 ${right ? 'md:-left-[7px]' : 'md:left-auto md:-right-[7px]'}`} />
              <p className="mono-label text-mute">{m.when} <span>· {kindLabel[m.kind]}</span></p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-tight md:text-3xl">{m.title}</h3>
              <p className="mono-label mt-1 normal-case tracking-normal">{m.place}</p>
              <p className="mt-3 text-paper/75">{m.detail}</p>
            </motion.li>
          )
        })}
      </ol>
    </Section>
  )
}
