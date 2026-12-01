import { profile } from '../../data/portfolio'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div><strong>{profile.name}</strong><span>{profile.role}</span></div>
        <nav aria-label="Footer navigation"><a href="/#projects">Projects</a><a href="/#ai-playground">AI Demo</a><a href="/#engineering">Tech Stack</a><a href="/#experience">Experience</a><a href="/#contact">Contact</a></nav>
        <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={`mailto:${profile.email}`}>Email ↗</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>Bangalore, India · <i className="status-dot" /> Local time <Time /></span></div>
    </footer>
  )
}

function Time() {
  const formatter = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })
  return <>{formatter.format(new Date())} IST</>
}
