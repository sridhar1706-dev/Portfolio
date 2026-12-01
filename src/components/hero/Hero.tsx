import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, FileDown } from 'lucide-react'
import { Terminal } from '../terminal/Terminal'

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
      <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <p className="availability"><i /> Bangalore, India <span>·</span> Open to a conversation</p>
        <h1>Building intelligent systems.<br /><em>Engineering digital experiences.</em></h1>
        <p className="hero-intro">I'm Sridhar Naik, a Full Stack & AI Software Engineer building scalable web applications, AI-powered systems and production-ready software.</p>
        <div className="hero-actions"><a className="button primary" href="#projects">Explore projects <ArrowDownRight size={17} /></a><a className="button secondary" href="/resume.html" download>Résumé <FileDown size={16} /></a><a className="text-link" href="#contact">Start a conversation <ArrowRight size={16} /></a></div>
      </motion.div>
      <motion.div className="hero-terminal" initial={reduce ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .18 }}><Terminal /></motion.div>
      <div className="hero-index" aria-hidden="true"><span>01</span><span>Product engineering × applied AI</span></div>
    </section>
  )
}
