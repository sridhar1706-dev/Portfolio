import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, FileDown } from 'lucide-react'
import { Terminal } from '../terminal/Terminal'

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
      <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <p className="hero-name">Sridhar Naik VS</p>
        <p className="availability"><i /> Full Stack & AI Software Engineer <span>·</span> Bangalore, India</p>
        <h1>Production software.<br /><em>Practical AI systems.</em></h1>
        <p className="hero-intro">Approximately two years building production web applications, RAG assessment workflows, REST APIs and large-scale document-processing systems.</p>
        <dl className="hero-specialties" aria-label="Core engineering capabilities"><div><dt>Frontend</dt><dd>React · TypeScript</dd></div><div><dt>Backend</dt><dd>Node.js · FastAPI · ASP.NET Core</dd></div><div><dt>Applied AI</dt><dd>RAG · Embeddings · Vector retrieval</dd></div></dl>
        <div className="hero-actions"><a className="button primary" href="#projects">View production work <ArrowDownRight size={17} /></a><a className="button secondary" href="/SridharNaik_Resume-AI.pdf" download="SridharNaik_Resume-AI.pdf">Résumé <FileDown size={16} /></a><a className="text-link" href="#contact">Contact me <ArrowRight size={16} /></a></div>
      </motion.div>
      <motion.div className="hero-terminal" initial={reduce ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .18 }}><Terminal /></motion.div>
      <div className="hero-index" aria-hidden="true"><span>01</span><span>Full stack · Applied AI · Backend systems</span></div>
    </section>
  )
}
