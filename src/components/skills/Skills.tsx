import { skillGroups } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  return (
    <section id="engineering" className="skills-section section-shell">
      <Reveal><SectionHeading eyebrow="Technology stack" title="Technologies I use to ship production systems." text="A practical stack spanning React interfaces, backend APIs, applied AI, databases and production delivery." /></Reveal>
      <div className="skill-grid">
        {skillGroups.map((group, index) => <Reveal className="skill-group" key={group.name}><div className="skill-index">0{index + 1}</div><h3>{group.name}</h3><div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></Reveal>)}
      </div>
    </section>
  )
}
