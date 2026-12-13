import { Section, SectionHead } from '../components/Section'
import { AssetImage } from '../components/AssetImage'
import { FadeUp } from '../components/Reveal'
import { Counter } from '../components/Counter'
import { stats } from '../data/profile'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

const Mark = ({ children }: { children: React.ReactNode }) => (
  <mark className="rounded-sm bg-transparent px-0.5 text-paper" style={{ backgroundImage: 'linear-gradient(transparent 62%, color-mix(in srgb, var(--muted) 24%, transparent) 62%)' }}>{children}</mark>
)

const pillars = [
  { k: 'Education', v: 'B.Tech in Electronics & Communication Engineering at PDPM IIITDM Jabalpur, CPI 8.2 / 10, expected May 2028.' },
  { k: 'Interests', v: 'I enjoy software development—from solving algorithmic problems in C++ to building backend APIs and data-driven tools with Python, FastAPI and Flask, and exploring applied machine learning.' },
  { k: 'Mindset', v: 'Deterministic, explainable systems. PolicyPulse is built to fail closed and to show why every decision was made.' },
  { k: 'Problem solving', v: 'Competitive programming: 300+ LeetCode problems and a Codeforces rating of 1273.' },
]

export function About({ theme }: { theme: 'dark' | 'light' }) {
  const reduced = useReducedMotion()
  return (
    <Section id="about" label="About" className="section-tone">
      <div aria-hidden className="grid-bg about-grid-mask absolute inset-0 -z-10 opacity-60" />
      <SectionHead no="02" label="The Mind" title="About" />

      <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-28">
          <div className={`relative aspect-[4/5] overflow-hidden rounded-t-[999px] ${theme === 'light' ? 'border-0 bg-transparent' : 'border border-line bg-ink-2'}`}>
            <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 70%, color-mix(in srgb, var(--accent) 28%, transparent), transparent 62%)' }} />
            <AssetImage
              src={theme === 'light' ? '/images/portrait-light-cutout.webp' : '/images/portrait-cutout.webp'} width={theme === 'light' ? 768 : 1254} height={theme === 'light' ? 768 : 1254} loading="lazy" decoding="async"
              alt={`Anuj Singh wearing a ${theme === 'light' ? 'navy' : 'black'} shirt and glasses`}
              fallbackLabel="Portrait unavailable"
              className={`absolute inset-0 h-full w-full max-w-none object-cover ${theme === 'light' ? 'object-[50%_24%]' : 'object-[50%_28%]'}`}
            />
          </div>
          <div className="mono-label mt-4 flex justify-between"><span>Jabalpur, India</span><span className="text-mute">ECE · B.Tech</span></div>
        </div>

        <div>
          <motion.h2
            aria-label="Think deeply. Build intelligently. Create meaningfully."
            initial={reduced ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduced ? 0 : 0.12 } } }}
            className="font-display text-hero font-bold uppercase leading-[0.98] tracking-tight"
          >
            {[
              ['Think', 'deeply.'],
              ['Build', 'intelligently.'],
              ['Create', 'meaningfully.'],
            ].map((line, i) => (
              <span key={line[0]} aria-hidden="true" className={`block ${i === 1 ? 'outline-text' : ''}`}>
                {line.map((word) => (
                  <motion.span
                    key={word}
                    variants={{ hidden: { opacity: 0.3 }, show: { opacity: 1, transition: { duration: reduced ? 0 : MOTION_DURATION.reveal, ease: MOTION_EASE } } }}
                    className="mr-[0.22em] inline-block"
                  >{word}</motion.span>
                ))}
              </span>
            ))}
          </motion.h2>
          <div className="mt-12 max-w-2xl space-y-6 text-lg leading-relaxed text-paper/75">
            <FadeUp>
              <p>
                I’m Anuj Singh, a third-year <Mark>Electronics &amp; Communication Engineering</Mark> undergraduate at PDPM IIITDM Jabalpur. I qualified JEE Main and JEE Advanced, and after an outstanding first year I earned a <Mark>merit-based branch migration</Mark> from Mechanical Engineering to ECE.
              </p>
            </FadeUp>
            <FadeUp delay={0.05}>
              <p>
                My software journey is built around <Mark>backend engineering</Mark>: REST APIs in FastAPI and Flask, data modelling with SQLAlchemy, and tools that turn data into decisions. I like systems that are testable and explain themselves, which is why PolicyPulse ships with 220 automated tests and CI.
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p>
                Beyond coursework I practise <Mark>data structures &amp; algorithms</Mark> regularly, serve as Training and Placement Representative at my institute, and compete in internal chess tournaments.
              </p>
            </FadeUp>
          </div>

          <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {pillars.map((p) => (
              <FadeUp key={p.k} className="bg-ink p-6">
                <dt className="mono-label mb-3 text-mute">{p.k}</dt>
                <dd className="text-sm leading-relaxed text-paper/75">{p.v}</dd>
              </FadeUp>
            ))}
          </dl>
        </div>
      </div>

      <ul className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-5" aria-label="Key numbers">
        {stats.map((s) => (
          <li key={s.label} className="bg-ink p-6">
            <div className="font-display text-card font-bold tabular-nums"><Counter value={s.value} decimals={s.decimals} suffix={s.suffix} /></div>
            <div className="mt-2 text-sm text-paper">{s.label}</div>
            <div className="mono-label mt-1">{s.note}</div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
