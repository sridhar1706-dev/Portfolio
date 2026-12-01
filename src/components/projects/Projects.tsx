import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectVisual } from './ProjectVisual'

export function Projects() {
  return (
    <section id="projects" className="projects section-shell">
      <Reveal><SectionHeading eyebrow="Selected work" title="Systems built for real operational weight." text="Three projects across applied AI, full-stack product engineering and high-scale document processing." /></Reveal>
      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <article className={`project-card project-${index + 1}`} style={{ '--project-accent': project.accent } as React.CSSProperties}>
              <div className="project-content"><div className="project-number">0{index + 1} / 03</div><p className="project-category">{project.category}</p><h3>{project.name}</h3><p className="project-role">Project role <strong>{project.role}</strong></p><p>{project.summary}</p><div className="project-metrics">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div><div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><Link className="case-link" to={`/projects/${project.slug}`}>View case study <ArrowUpRight size={17} /></Link></div>
              <ProjectVisual type={project.slug} />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
