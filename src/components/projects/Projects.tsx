import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectVisual } from './ProjectVisual'

export function Projects() {
  return (
    <section id="projects" className="projects section-shell">
      <Reveal><SectionHeading eyebrow="Production projects" title="Systems I’ve helped build and ship." text="Applied AI, full-stack product engineering and backend document processing—each presented with my role, contribution and verified impact." /></Reveal>
      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <article className={`project-card project-${index + 1}`} style={{ '--project-accent': project.accent } as React.CSSProperties}>
              <div className="project-content"><div className="project-number">0{index + 1} / 03</div><p className="project-category">{project.category}</p><h3>{project.name}</h3><p className="project-role">Project role <strong>{project.role}</strong></p><p>{project.summary}</p><div className="project-contribution"><small>Engineering contribution</small><p>{project.recruiterSummary}</p></div><div className="project-metrics">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div><div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><Link className="case-link" to={`/projects/${project.slug}`}>View engineering case study <ArrowUpRight size={17} /></Link></div>
              <ProjectVisual type={project.slug} />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
