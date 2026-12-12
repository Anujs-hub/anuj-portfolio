import { lazy, useCallback, useRef, useState } from 'react'
import { Section, SectionHead } from '../components/Section'
import { groups, skills, type Skill } from '../data/skills'
import { projects } from '../data/projects'
import { certificates } from '../data/certificates'
import { scrollToId } from '../lib/scroll'
import { Scene } from '../components/SceneBoundary'
import { useMediaQuery, useOnScreen, useReducedMotion } from '../lib/hooks'
import type { ScenePalette } from '../lib/theme'

const SkillNetwork = lazy(() => import('../components/three/SkillNetwork'))

function Detail({ skill }: { skill: Skill | null }) {
  if (!skill) {
    return (
      <div className="text-mute">
        <p className="mono-label mb-3 text-mute">Explore the network</p>
        <p className="text-sm leading-relaxed">Select a skill to see how it connects to verified projects and certificates. No skill is assigned a made-up rating.</p>
      </div>
    )
  }
  const projectLinks = (skill.projects ?? []).flatMap((id) => {
    const project = projects.find((item) => item.id === id)
    return project ? [project] : []
  })
  const certificateLinks = (skill.certs ?? []).flatMap((id) => {
    const certificate = certificates.find((item) => item.id === id)
    return certificate ? [certificate] : []
  })
  const group = groups.find((item) => item.id === skill.group)
  return (
    <div>
      <p className="mono-label mb-2 text-mute">{group?.label}</p>
      <h3 className="font-display text-3xl font-bold">{skill.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-paper/75">{skill.blurb}</p>
      {projectLinks.length > 0 && (
        <div className="mt-5">
          <p className="mono-label mb-2">Used in</p>
          <ul className="flex flex-wrap gap-2">
            {projectLinks.map((project) => (
              <li key={project.id}><button onClick={() => scrollToId('projects')} className="rounded-full border border-line px-3 py-1 text-xs transition-colors hover:border-accent hover:text-accent">{project.title}</button></li>
            ))}
          </ul>
        </div>
      )}
      {certificateLinks.length > 0 && (
        <div className="mt-5">
          <p className="mono-label mb-2">Backed by</p>
          <ul className="space-y-1 text-xs text-paper/70">
            {certificateLinks.map((certificate) => <li key={certificate.id}>{certificate.title} <span className="text-mute">· {certificate.issuer}</span></li>)}
          </ul>
        </div>
      )}
      {!projectLinks.length && !certificateLinks.length && <p className="mono-label mt-5">Education foundation</p>}
    </div>
  )
}

function NetworkFallback() {
  const positions = [[500, 60], [770, 250], [660, 570], [340, 570], [230, 250]]
  return (
    <svg viewBox="0 0 1000 650" className="h-full w-full" aria-hidden="true">
      {positions.map(([x, y], i) => <line key={`line-${i}`} x1="500" y1="325" x2={x} y2={y} stroke="var(--svg-line)" />)}
      {positions.map(([x, y], i) => <g key={`node-${i}`}><circle cx={x} cy={y} r="12" fill="var(--accent)" /><circle cx={x} cy={y} r="28" fill="none" stroke="var(--svg-line)" /></g>)}
      <circle cx="500" cy="325" r="36" fill="var(--ink-2)" stroke="var(--accent)" />
      <text x="500" y="330" fill="var(--paper)" fontSize="16" textAnchor="middle">ECE</text>
    </svg>
  )
}

export function Skills({ scenePalette }: { scenePalette: ScenePalette }) {
  const [active, setActive] = useState<Skill | null>(null)
  const networkRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')
  const [sceneRequested, setSceneRequested] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const choose = (skill: Skill) => setActive((current) => current?.name === skill.name ? null : skill)
  const onSceneReady = useCallback(() => setSceneReady(true), [])
  const onSceneError = useCallback(() => setSceneReady(false), [])
  const requestScene = useCallback(() => {
    if (!reduced) setSceneRequested(true)
  }, [reduced])
  const visible = useOnScreen(networkRef, '120px', requestScene)

  return (
    <Section id="skills" label="Skills">
      <SectionHead no="03" label="The Technology Network" title="Skills" kicker="Explore the network or use the readable list. Each skill connects to real projects or certificates where applicable." />

      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
        <div ref={networkRef} className="relative min-h-[300px] overflow-hidden rounded-3xl border border-line bg-ink-2/50 sm:min-h-[420px]" role="img" aria-label="Rotating 3D network connecting skills to five disciplines">
          <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
          <div className="absolute inset-0">
            <div className={`absolute inset-0 scene-fade ${sceneReady && !reduced ? 'opacity-0' : 'opacity-100'}`}>
              <NetworkFallback />
            </div>
            {sceneRequested && (
              <div className={`absolute inset-0 scene-fade ${sceneReady && !reduced ? 'opacity-100' : 'opacity-0'}`}>
                <Scene fallback={null} onError={onSceneError}>
                  <SkillNetwork
                    active={visible}
                    reduced={reduced}
                    activeSkill={active?.name ?? null}
                    colors={scenePalette}
                    pixelRatio={mobile ? 1.2 : 1.5}
                    onReady={onSceneReady}
                  />
                </Scene>
              </div>
            )}
          </div>
          <p className="mono-label absolute bottom-4 left-5 text-paper/70">Select a skill to highlight its connections</p>
        </div>

        <aside aria-live="polite" className="min-h-[240px] rounded-3xl border border-line bg-ink-2 p-6 sm:p-7">
          <Detail skill={active} />
        </aside>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-5">
        {groups.map((group) => (
          <section key={group.id} aria-label={`${group.label} skills`}>
            <h3 className="mono-label mb-3 text-mute">{group.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {skills.filter((skill) => skill.group === group.id).map((skill) => (
                <li key={skill.name}>
                  <button
                    onClick={() => choose(skill)}
                    onMouseEnter={() => setActive(skill)}
                    onFocus={() => setActive(skill)}
                    aria-pressed={active?.name === skill.name}
                    className={`rounded-full border px-3 py-2 text-sm transition-colors ${active?.name === skill.name ? 'border-accent bg-accent text-button-text' : 'border-line hover:border-accent'}`}
                  >{skill.name}</button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  )
}
