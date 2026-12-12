import { motion, type Variants } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks'
import type { ElementType, ReactNode } from 'react'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

interface CharsProps {
  text: string
  className?: string
  as?: ElementType
  delay?: number
  stagger?: number
  /** animate immediately (true) or when scrolled into view (false) */
  now?: boolean
  /** controlled playback: hidden until true */
  play?: boolean
}

/** Character-by-character reveal. Parent keeps the full text for assistive tech. */
export function Chars({ text, className, as = 'span', delay = 0, stagger = 0.03, now = false, play }: CharsProps) {
  const reduced = useReducedMotion()
  const Tag = as as ElementType
  const words = text.split(' ')
  const item: Variants = {
    hidden: { y: '110%', opacity: 0 },
    show: { y: '0%', opacity: 1, transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE } },
  }
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }
  if (reduced) return <Tag className={className}>{text}</Tag>
  const motionProps = play !== undefined
    ? { initial: 'hidden', animate: play ? 'show' : 'hidden' }
    : now
      ? { initial: 'hidden', animate: 'show' }
      : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
  return (
    <Tag className={className} aria-label={text}>
      <motion.span variants={container} {...motionProps} aria-hidden className="inline">
        {words.map((w, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {[...w].map((ch, ci) => (
              <span key={ci} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
                <motion.span variants={item} className="inline-block">
                  {ch}
                </motion.span>
              </span>
            ))}
            {wi < words.length - 1 && <span className="inline-block w-[0.28em]" />}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

interface LinesProps {
  lines: ReactNode[]
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  now?: boolean
  play?: boolean
}

/** Masked line-by-line reveal. */
export function Lines({ lines, className, lineClassName, delay = 0, stagger = 0.12, now = false, play }: LinesProps) {
  const reduced = useReducedMotion()
  if (reduced)
    return (
      <div className={className}>
        {lines.map((l, i) => (
          <div key={i} className={lineClassName}>{l}</div>
        ))}
      </div>
    )
  const motionProps = play !== undefined
    ? { initial: 'hidden', animate: play ? 'show' : 'hidden' }
    : now
      ? { initial: 'hidden', animate: 'show' }
      : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-12% 0px' } }
  return (
    <motion.div
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...motionProps}
    >
      {lines.map((l, i) => (
        <div key={i} className="overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.div
            className={lineClassName}
            variants={{ hidden: { y: '115%' }, show: { y: '0%', transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE } } }}
          >
            {l}
          </motion.div>
        </div>
      ))}
    </motion.div>
  )
}

export function FadeUp({ children, className, delay = 0, y = 16 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: MOTION_DURATION.reveal, ease: MOTION_EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
