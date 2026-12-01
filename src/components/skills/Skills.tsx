import { skillGroups } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  return (
    <section id="engineering" className="skills-section section-shell">
      <Reveal><SectionHeading eyebrow="Engineering toolkit" title="Tools chosen for the system in front of me." text="A practical stack spanning interfaces, APIs, applied AI, data and production delivery." /></Reveal>
      <div className="skill-grid">
        {skillGroups.map((group, index) => <Reveal className="skill-group" key={group.name}><div className="skill-index">0{index + 1}</div><h3>{group.name}</h3><div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></Reveal>)}
      </div>
    </section>
  )
}
