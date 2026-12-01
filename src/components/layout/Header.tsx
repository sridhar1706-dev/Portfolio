import { useEffect, useState } from 'react'
import { Github, Menu, X, FileDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/portfolio'

const links = [
  ['Home', '/#home'], ['Projects', '/#projects'], ['Engineering', '/#engineering'], ['About', '/#about'], ['Contact', '/#contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="Sridhar Naik home"><span>SN</span><i /></Link>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <div className="nav-mobile-actions">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href="/resume.html" download>Résumé</a>
          </div>
        </nav>
        <div className="nav-actions">
          <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a>
          <a className="nav-resume" href="/resume.html" download><FileDown size={15} /> Résumé</a>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  )
}
