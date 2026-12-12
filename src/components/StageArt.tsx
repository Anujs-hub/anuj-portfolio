import { motion } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks'
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion'

const draw = { hidden: { pathLength: 0, opacity: 0 }, show: (i: number) => ({ pathLength: 1, opacity: 1, transition: { duration: MOTION_DURATION.reveal, delay: 0.08 * i, ease: MOTION_EASE } }) }
const common = { stroke: 'var(--accent)', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, variants: draw }
const dim = { ...common, stroke: 'var(--svg-dim)' }

function Wrap({ children, label }: { children: React.ReactNode; label: string }) {
  const reduced = useReducedMotion()
  return (
    <motion.svg viewBox="0 0 240 150" role="img" aria-label={label} initial={reduced ? 'show' : 'hidden'} animate="show" whileInView={reduced ? undefined : 'show'} viewport={{ once: true, margin: '-15% 0px' }} className="h-full w-full">
      <rect x="1" y="1" width="238" height="148" rx="10" fill="var(--ink-2)" stroke="var(--line)" opacity=".95" />
      {children}
    </motion.svg>
  )
}

export function StageArt({ n }: { n: number }) {
  switch (n) {
    case 0:
      return (
        <Wrap label="Requirement nodes connected into a problem graph">
          {[[40, 40], [120, 28], [200, 52], [70, 110], [160, 112]].map(([x, y], i) => <motion.circle key={i} cx={x} cy={y} r={7} {...common} custom={i} />)}
          <motion.path d="M47 40 113 30M127 31 194 50M43 46 66 104M77 108 154 111M165 106 197 58M120 35 160 105" {...dim} custom={3} />
          <motion.circle cx="120" cy="75" r="22" {...common} custom={5} />
          <motion.path d="M136 91l16 16" {...common} custom={6} />
        </Wrap>
      )
    case 1:
      return (
        <Wrap label="Layered architecture blocks">
          <motion.rect x="85" y="14" width="70" height="22" rx="4" {...common} custom={0} />
          <motion.rect x="30" y="52" width="180" height="22" rx="4" {...common} custom={1} />
          {[30, 92, 154].map((x, i) => <motion.rect key={x} x={x} y="92" width="56" height="20" rx="4" {...dim} custom={2 + i} />)}
          <motion.rect x="60" y="124" width="120" height="16" rx="4" {...common} custom={5} />
          <motion.path d="M120 36v16M58 74v18M120 74v18M182 74v18M120 112v12" {...dim} custom={6} />
        </Wrap>
      )
    case 2:
      return (
        <Wrap label="Lines of code being written">
          {[[20, 30, 120], [36, 48, 150], [36, 66, 100], [20, 84, 70], [36, 102, 140], [20, 120, 90]].map(([x, y, l], i) => (
            <motion.path key={i} d={`M${x} ${y}h${l}`} {...(i % 2 ? dim : common)} strokeWidth={4} custom={i} />
          ))}
          <motion.path d="M190 50l-16 25 16 25M214 50l16 25-16 25" {...common} custom={6} />
        </Wrap>
      )
    case 3:
      return (
        <Wrap label="Checklist of passing tests">
          {[34, 66, 98].map((y, i) => (
            <g key={y}>
              <motion.rect x="30" y={y - 10} width="20" height="20" rx="4" {...dim} custom={i} />
              <motion.path d={`M35 ${y}l5 5 8-10`} {...common} custom={i + 1} />
              <motion.path d={`M64 ${y}h${110 - i * 20}`} {...dim} strokeWidth={3} custom={i + 1} />
            </g>
          ))}
          <motion.path d="M30 126h180" {...common} custom={5} />
        </Wrap>
      )
    default:
      return (
        <Wrap label="Performance curve being optimised">
          <motion.path d="M24 120h196M24 24v96" {...dim} custom={0} />
          <motion.path d="M30 100C60 96 80 40 110 56S160 110 214 36" {...common} custom={1} />
          <motion.path d="M30 100C70 100 100 90 130 78S180 50 214 36" {...dim} strokeDasharray="4 6" custom={3} />
          <motion.circle cx="214" cy="36" r="5" {...common} custom={5} />
        </Wrap>
      )
  }
}
