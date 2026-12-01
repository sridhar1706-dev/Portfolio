import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArchitectureExplorer } from '../components/architecture/ArchitectureExplorer'
import { ProjectVisual } from '../components/projects/ProjectVisual'
import { Reveal } from '../components/ui/Reveal'
import { projects } from '../data/portfolio'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  useDocumentTitle(
    project ? `${project.name} case study — Sridhar Naik VS` : 'Project not found — Sridhar Naik VS',
    project?.summary ?? 'The requested portfolio case study could not be found.',
  )
  if (!project) return <Navigate to="/404" replace />
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  return (
    <article className="case-study" style={{ '--project-accent': project.accent } as React.CSSProperties}>
      <header className="case-hero section-shell"><Link className="back-link" to="/#projects"><ArrowLeft /> All projects</Link><div className="case-kicker">Engineering case study · {project.category}</div><h1>{project.name}</h1><p>{project.summary}</p><div className="case-meta"><div><span>My role</span><strong>{project.role}</strong></div><div><span>Verified scale</span><strong>{project.metrics.join(' · ')}</strong></div><div><span>Core stack</span><strong>{project.stack.slice(0, 4).join(' · ')}</strong></div></div><ProjectVisual type={project.slug} /></header>
      <div className="case-body section-shell">
        <Reveal className="case-overview"><div><p className="eyebrow"><span />Overview</p><h2>Engineering context</h2></div><p>{project.context}</p></Reveal>
        <div className="case-split"><Reveal><small>01 / Production challenge</small><h2>What the system needed to solve</h2><p>{project.challenge}</p></Reveal><Reveal><small>02 / My contribution</small><h2>What I engineered</h2><p>{project.solution}</p></Reveal></div>
        <Reveal className="case-stack"><p className="eyebrow"><span />Technology</p><div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div></Reveal>
        <Reveal className="architecture-section"><p className="eyebrow"><span />Architecture explorer</p><h2>A conceptual view of the workflow.</h2><ArchitectureExplorer nodes={project.nodes} accent={project.accent} /></Reveal>
        <div className="case-split outcomes"><Reveal><small>03 / Measurable impact</small><h2>Verified production outcomes</h2><ul>{project.impact.map((item) => <li key={item}><CheckCircle2 />{item}</li>)}</ul></Reveal><Reveal><small>04 / Engineering takeaway</small><h2>What the work reinforced</h2><p>{project.learning}</p></Reveal></div>
      </div>
      <Link className="next-case section-shell" to={`/projects/${next.slug}`}><span>Next case study</span><strong>{next.name}</strong><ArrowRight /></Link>
    </article>
  )
}
