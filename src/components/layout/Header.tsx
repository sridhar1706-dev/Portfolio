import { useEffect, useRef, useState } from 'react'
import { Github, Menu, X, FileDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/portfolio'

const links = [
  ['Projects', '/#projects'], ['AI Demo', '/#ai-playground'], ['Tech Stack', '/#engineering'], ['Experience', '/#experience'], ['Contact', '/#contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        requestAnimationFrame(() => menuButtonRef.current?.focus())
      }
    }
    const closeOnDesktop = () => {
      if (window.innerWidth > 820) setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnDesktop)
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="Sridhar Naik home"><span>SN</span><i aria-hidden="true" /></Link>
        <nav id="primary-navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {links.map(([label, href], index) => <a ref={index === 0 ? firstLinkRef : undefined} key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <div className="nav-mobile-actions">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href="/SridharNaik_Resume-AI.pdf" download="SridharNaik_Resume-AI.pdf">Résumé</a>
          </div>
        </nav>
        <div className="nav-actions">
          <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a>
          <a className="nav-resume" href="/SridharNaik_Resume-AI.pdf" download="SridharNaik_Resume-AI.pdf"><FileDown size={15} /> Résumé</a>
          <button ref={menuButtonRef} className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  )
}
