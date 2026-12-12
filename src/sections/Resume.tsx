import { Section, SectionHead } from '../components/Section'
import { ArrowIcon } from '../components/Icons'
import { TiltCard } from '../components/TiltCard'
import { profile } from '../data/profile'

const facts = [
  ['Education', 'B.Tech, Electronics & Communication Engineering. PDPM IIITDM Jabalpur. CPI 8.2 / 10. Expected May 2028.'],
  ['Technical skills', 'C++, Python, JavaScript, SQL · FastAPI, Flask, SQLAlchemy · Pandas, NumPy, Scikit-learn · Git, GitHub Actions.'],
  ['Projects', 'PolicyPulse, AI-Powered Resume Analyzer, Smart Expense Tracker & Spending Predictor.'],
  ['Highlights', 'Training & Placement Representative · 300+ LeetCode problems · Codeforces 1273.'],
]

export function Resume() {
  return (
    <Section id="resume" label="Resume">
      <SectionHead no="08" label="Professional Profile" title="Résumé" />
      <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <TiltCard className="mx-auto flex aspect-[0.82] w-full max-w-[420px] flex-col justify-between overflow-hidden rounded-[20px] border border-line bg-ink-2 p-8" max={4}>
            <div>
              <p className="mono-label text-mute">Résumé</p>
              <h3 className="mt-6 font-display text-4xl font-bold">{profile.name}</h3>
              <p className="mt-3 text-paper/75">Electronics &amp; Communication Engineering</p>
            </div>
            <p className="border-t border-line pt-5 text-sm leading-relaxed text-mute">Full document shared on request to keep personal identifiers out of public files.</p>
          </TiltCard>
        </div>

        <div>
          <dl className="space-y-6">
            {facts.map(([k, v]) => (<div key={k} className="border-b border-line pb-6"><dt className="mono-label mb-2 text-mute">{k}</dt><dd className="text-paper/80">{v}</dd></div>))}
          </dl>
          <div className="mt-10">
            <a href={`mailto:${profile.email}?subject=Resume%20request`} className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 font-semibold text-button-text">Request résumé <ArrowIcon /></a>
          </div>
        </div>
      </div>
    </Section>
  )
}
