import { projects } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="experience section-shell">
      <Reveal><SectionHeading eyebrow="Experience" title="Software engineering across AI, product and backend systems." text="Production contributions at Inobeta Solutions across three distinct engineering domains." /></Reveal>
      <Reveal className="timeline">
        <div className="timeline-rail"><i /></div>
        <div className="timeline-meta"><span>Aug 2024 — Present</span><small>Bangalore, India</small></div>
        <article><p>Software Engineer</p><h3>Inobeta Solutions Pvt. Ltd.</h3><p className="timeline-summary">Contributing to production systems across AI-backed learning, multi-brand restaurant operations, and large-scale document processing.</p><div className="timeline-projects">{projects.map((project) => <div key={project.slug}><strong>{project.name}</strong><span>{project.role}</span><p>{project.summary}</p></div>)}</div></article>
      </Reveal>
    </section>
  )
}
