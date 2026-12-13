import { motion } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks'

const stages = [
  {
    no: '01',
    title: 'Think & Discover',
    description: 'Every solution starts with understanding the problem. I explore ideas, research requirements, analyze challenges and identify the right approach before writing code.',
    visual: 'think',
  },
  {
    no: '02',
    title: 'Design & Build',
    description: 'Transforming ideas into practical solutions through thoughtful architecture, intuitive interfaces, clean code and the right combination of technologies.',
    visual: 'build',
  },
  {
    no: '03',
    title: 'Test & Evolve',
    description: 'I continuously test, debug, optimize and refine my solutions to improve reliability, performance and user experience.',
    visual: 'evolve',
  },
] as const

const reveal = {
  hidden: { opacity: 0, y: 30, rotateX: -7, scale: 0.98 },
  visible: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
}

function StageVisual({ type }: { type: (typeof stages)[number]['visual'] }) {
  return (
    <svg viewBox="0 0 320 160" className={`engineering-visual engineering-visual--${type}`} aria-hidden="true">
      <defs>
        <radialGradient id={`engineering-glow-${type}`}>
          <stop offset="0" stopColor="var(--engineering-orange)" stopOpacity=".28" />
          <stop offset="1" stopColor="var(--engineering-orange)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="82" rx="96" ry="66" fill={`url(#engineering-glow-${type})`} />

      {type === 'think' && (
        <g>
          <ellipse className="engineering-visual__orbit" cx="160" cy="80" rx="92" ry="42" fill="none" stroke="var(--engineering-orange)" strokeOpacity=".28" strokeDasharray="3 7" />
          <g className="engineering-visual__wire" fill="none" stroke="var(--engineering-orange)" strokeWidth="1.2">
            <path d="m87 55 42 21 33-38 36 42 39-27M87 55l18 57 57-36 37 39 38-62M105 112l56 21 38-18" />
            <path d="M129 76 161 133M198 80l-37 53" strokeOpacity=".55" />
          </g>
          <g className="engineering-visual__float-a">
            <circle className="engineering-visual__node" cx="161" cy="80" r="8" />
            <circle cx="161" cy="80" r="17" fill="none" stroke="var(--engineering-orange)" strokeOpacity=".5" />
          </g>
          <g className="engineering-visual__float-b" fill="var(--engineering-orange)">
            <circle cx="87" cy="55" r="4" /><circle cx="129" cy="76" r="5" /><circle cx="162" cy="38" r="4" />
            <circle cx="198" cy="80" r="5" /><circle cx="237" cy="53" r="4" /><circle cx="105" cy="112" r="4" />
            <circle cx="161" cy="133" r="4" /><circle cx="198" cy="115" r="5" /><circle cx="237" cy="91" r="3" />
          </g>
        </g>
      )}

      {type === 'build' && (
        <g>
          <g className="engineering-visual__wire" fill="none" stroke="var(--engineering-orange)" strokeWidth="1.2">
            <path d="M160 35v19M91 111h42m54 0h42M160 102v24" />
            <path d="m133 82 27-28 27 28-27 20z" strokeOpacity=".65" />
          </g>
          <g className="engineering-visual__float-a">
            <rect x="121" y="24" width="78" height="31" rx="5" fill="var(--surface)" stroke="var(--engineering-orange)" strokeOpacity=".8" />
            <path d="M130 34h25m-25 7h48" stroke="var(--engineering-orange)" strokeOpacity=".65" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g className="engineering-visual__float-b">
            <rect x="57" y="91" width="76" height="39" rx="6" fill="var(--surface)" stroke="var(--engineering-orange)" strokeOpacity=".6" />
            <rect x="187" y="91" width="76" height="39" rx="6" fill="var(--surface)" stroke="var(--engineering-orange)" strokeOpacity=".6" />
            <path d="M68 103h23m-23 8h43m-43 8h31M198 103h27m-27 8h43m-43 8h29" stroke="var(--engineering-orange)" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
          </g>
          <path d="m154 78 6-7 6 7-6 7z" fill="var(--engineering-orange)" />
        </g>
      )}

      {type === 'evolve' && (
        <g>
          <g className="engineering-visual__wire" fill="none" stroke="var(--engineering-orange)" strokeWidth="1.2">
            <path d="m160 37 55 31v41l-55 31-55-31V68z" />
            <path d="m160 58 36 20v25l-36 20-36-20V78zM105 68l55 32 55-32M160 100v40" strokeOpacity=".68" />
          </g>
          <g className="engineering-visual__orbit" fill="none" stroke="var(--engineering-orange)" strokeOpacity=".5">
            <ellipse cx="160" cy="88" rx="77" ry="57" strokeDasharray="2 7" />
            <circle cx="160" cy="100" r="23" />
          </g>
          <g className="engineering-visual__float-a" fill="var(--engineering-orange)">
            <circle cx="160" cy="37" r="5" /><circle cx="215" cy="68" r="4" /><circle cx="215" cy="109" r="5" />
            <circle cx="160" cy="140" r="4" /><circle cx="105" cy="109" r="5" /><circle cx="105" cy="68" r="4" />
          </g>
          <circle className="engineering-visual__pulse" cx="160" cy="100" r="8" fill="var(--engineering-orange)" />
        </g>
      )}
    </svg>
  )
}

/** A three-part philosophy revealed in sequence as it enters view. */
export function EngineeringStages() {
  const reduced = useReducedMotion()

  return (
    <div className="site-container mb-20 md:mb-28">
      <motion.div
        initial={reduced ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={{ visible: { transition: { staggerChildren: reduced ? 0 : 0.18 } } }}
        style={{ perspective: 1200 }}
        className="engineering-stages grid min-w-0 gap-4 md:grid-cols-3 md:gap-5"
      >
        {stages.map((stage) => (
          <motion.article
            key={stage.no}
            variants={reveal}
            transition={reduced ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="engineering-stage min-w-0 overflow-hidden rounded-2xl border border-line bg-ink-2/70 p-5 shadow-soft sm:p-6 md:min-h-[450px]"
          >
            <div className="flex items-center gap-3">
              <span className="mono-label engineering-stage__number">{stage.no}</span>
              <span aria-hidden className="h-px flex-1 bg-line" />
              <span className="mono-label">Engineering philosophy</span>
            </div>
            <div className="engineering-stage__visual my-5 flex items-center justify-center rounded-xl border border-line bg-ink/60 px-3">
              <StageVisual type={stage.visual} />
            </div>
            <h3 className="font-display text-card font-bold uppercase leading-tight tracking-tight">{stage.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/75">{stage.description}</p>
          </motion.article>
        ))}
      </motion.div>
    </div>
  )
}
