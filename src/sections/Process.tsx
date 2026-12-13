import { Section, SectionHead } from '../components/Section'
import { EngineeringStages } from '../components/EngineeringStages'

export function Process() {
  return (
    <div id="process" aria-label="Engineering process" className="relative">
      <Section id="process-intro" label="Engineering philosophy" className="!pb-10">
        <SectionHead no="05" label="Engineering Philosophy" title="How I Engineer" kicker="From understanding problems to building solutions that make an impact." />
      </Section>
      <EngineeringStages />
    </div>
  )
}
