import type { Project } from '../data/projects'
import { useRef } from 'react'
import { useOnScreen } from '../lib/hooks'

const descriptions: Record<Project['id'], string> = {
  policypulse: 'Illustrative 3D concept of an access request moving through a security policy gate.',
  'resume-analyzer': 'Illustrative 3D concept of a résumé document being scanned.',
  'expense-tracker': 'Illustrative 3D concept of spending history and forecast bars.',
}

export function ProjectVisual({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useOnScreen(ref, '0px')
  return (
    <div ref={ref} role="img" aria-label={descriptions[project.id]} className="project-visual group relative mb-6 h-32 w-full max-w-xs overflow-hidden rounded-xl border border-line bg-ink-2 [perspective:700px]">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-50" />
      <p className="mono-label absolute left-3 top-3 z-10 text-[0.6rem] text-mute">Concept visual</p>

      {project.id === 'policypulse' && (
        <div aria-hidden className="absolute inset-0 flex items-center justify-center [transform-style:preserve-3d] transition-transform duration-300 ease-studio group-hover:[transform:rotateX(4deg)_rotateY(-5deg)]">
          <div className="absolute left-[18%] top-1/2 h-12 w-2 -translate-y-1/2 bg-accent/70 [transform:translateZ(14px)]" />
          <div className="absolute right-[18%] top-1/2 h-12 w-2 -translate-y-1/2 bg-accent/70 [transform:translateZ(14px)]" />
          <div className="absolute left-[18%] right-[18%] top-1/2 h-1 -translate-y-1/2 bg-accent/40" />
          <div className="absolute left-[37%] top-[43%] h-4 w-4 rotate-45 rounded-sm border border-paper bg-accent shadow-[0_0_16px_var(--accent-glow)] [transform:translateZ(26px)]" />
          <span className="mono-label absolute bottom-3 right-3 text-[0.58rem] text-mute">REQUEST → POLICY</span>
        </div>
      )}

      {project.id === 'resume-analyzer' && (
        <div aria-hidden className="absolute inset-0 flex items-center justify-center [perspective:500px]">
          <div className="relative h-[4.5rem] w-14 rounded-sm border border-paper/40 bg-ink px-2 pt-3 shadow-soft [transform:rotateY(-18deg)_rotateX(8deg)_translateZ(18px)]">
            <div className="mb-1.5 h-1 w-6 rounded-full bg-accent/80" />
            <div className="mb-1 h-px w-full bg-paper/35" />
            <div className="mb-1 h-px w-4/5 bg-paper/25" />
            <div className="mb-1 h-px w-full bg-paper/25" />
            <div className="h-px w-3/5 bg-paper/25" />
            <div className={`project-scan-line absolute inset-x-0 top-1/2 h-px bg-accent shadow-[0_0_8px_var(--accent)] ${visible ? 'project-scan-line--active' : ''}`} />
          </div>
          <span className="mono-label absolute bottom-3 right-3 text-[0.58rem] text-mute">DOCUMENT SCAN</span>
        </div>
      )}

      {project.id === 'expense-tracker' && (
        <div aria-hidden className="absolute inset-0 flex items-end justify-center gap-2 pb-5 pt-12 [perspective:500px]">
          {[26, 43, 34, 57, 48, 68].map((height, index) => (
            <div
              key={index}
              className={`w-5 rounded-t-sm [transform:rotateX(12deg)_rotateY(-10deg)_translateZ(12px)] ${index > 3 ? 'border border-dashed border-accent bg-accent/10' : 'bg-accent/70'}`}
              style={{ height: `${height}px` }}
            />
          ))}
          <span className="mono-label absolute bottom-3 right-3 text-[0.58rem] text-mute">HISTORY → FORECAST</span>
        </div>
      )}
    </div>
  )
}
