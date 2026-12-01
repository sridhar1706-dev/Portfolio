import { ArrowUpRight, Braces, BrainCircuit, Layers3 } from 'lucide-react'
import { Reveal } from './ui/Reveal'

export function About() {
  return (
    <section id="about" className="about section-shell">
      <Reveal className="about-title"><p className="eyebrow"><span />About</p><h2>I work where product thinking meets system design.</h2></Reveal>
      <Reveal className="about-content"><p className="about-lead">I’m a software engineer with approximately two years of experience building production web applications in Bangalore.</p><p>My work moves between responsive interfaces, API design, data systems and applied AI. I enjoy turning ambiguous requirements into clear workflows, then following the details through authentication, retrieval, background processing, document generation and deployment.</p><p>I’m especially interested in AI applications that are grounded, observable and useful within a larger product—not AI features added for their own sake.</p><a className="text-link" href="#contact">Start a conversation <ArrowUpRight /></a></Reveal>
      <div className="about-principles"><Reveal><BrainCircuit /><strong>Ground AI in evidence</strong><span>Retrieval, clear context and evaluated outputs.</span></Reveal><Reveal><Layers3 /><strong>Design the whole flow</strong><span>From interface state to API and persistence.</span></Reveal><Reveal><Braces /><strong>Build for operations</strong><span>Permissions, retries, exports and real daily use.</span></Reveal></div>
    </section>
  )
}
