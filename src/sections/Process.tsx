import { Section, SectionHead } from '../components/Section'
import { CodeToArchitecture } from '../components/CodeToArchitecture'
import { StageArt } from '../components/StageArt'
import { FadeUp } from '../components/Reveal'

const stages = [
  { n: '01', t: 'Analyze', d: 'Frame the problem before touching code. Threat model, policy model and decision rules are written down first.', e: 'PolicyPulse ships THREAT_MODEL.md and POLICY_MODEL.md' },
  { n: '02', t: 'Architect', d: 'Separate concerns so each layer can be reasoned about alone: routes, a pure policy engine, services and models.', e: 'PolicyPulse ARCHITECTURE.md describes the layering' },
  { n: '03', t: 'Develop', d: 'Strict request validation, whitelisted policy conditions and no user-supplied code ever executed.', e: 'Pydantic validation in PolicyPulse' },
  { n: '04', t: 'Test', d: 'Behaviour is pinned by automated tests that run against isolated temporary databases and in CI.', e: '220 tests passing, GitHub Actions workflow' },
  { n: '05', t: 'Optimize', d: 'Fail-closed defaults, explainable risk scores, paginated audit logs and CSV export hardened against formula injection.', e: 'Documented in the PolicyPulse README' },
]

export function Process() {
  return (
    <div id="process" aria-label="Engineering process" className="relative">
      <Section id="process-intro" label="Engineering process" className="!pb-10">
        <SectionHead no="05" label="How I Build" title="Engineering Process" kicker="Scroll to watch loose code assemble into a system. Each stage below is backed by something you can inspect in the PolicyPulse repository." />
      </Section>
      <CodeToArchitecture />
      <div className="site-container pb-24 md:pb-36">
        <ol className="divide-y divide-line border-y border-line">
          {stages.map((s, i) => (
            <li key={s.n}>
              <FadeUp className="grid items-center gap-8 py-10 md:grid-cols-[120px_1fr_300px] md:py-14">
                <span className="font-display text-project font-bold text-mute" aria-hidden>{s.n}</span>
                <div>
                  <h3 className="font-display text-card font-bold uppercase tracking-tight"><span className="sr-only">{s.n} — </span>{s.t}</h3>
                  <p className="mt-4 max-w-xl text-paper/75">{s.d}</p>
                  <p className="mono-label mt-4 normal-case tracking-normal">Evidence: {s.e}</p>
                </div>
                <div className="aspect-[8/5] w-full max-w-xs"><StageArt n={i} /></div>
              </FadeUp>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
