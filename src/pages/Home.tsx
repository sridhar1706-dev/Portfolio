import { lazy, Suspense } from 'react'
import { About } from '../components/About'
import { Experience } from '../components/Experience'
import { Contact } from '../components/contact/Contact'
import { Hero } from '../components/hero/Hero'
import { ProfileSnapshot } from '../components/ProfileSnapshot'
import { Metrics } from '../components/projects/Metrics'
import { Projects } from '../components/projects/Projects'
import { Skills } from '../components/skills/Skills'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const AIPlayground = lazy(() => import('../components/playground/AIPlayground').then((module) => ({ default: module.AIPlayground })))

export default function Home() {
  useDocumentTitle('Sridhar Naik VS — Full Stack & AI Software Engineer', 'Portfolio of Sridhar Naik VS, building scalable web applications, AI-powered systems and production-ready software.')
  return <><Hero /><ProfileSnapshot /><Metrics /><Projects /><Suspense fallback={<div className="section-shell section-loading">Loading interactive playground…</div>}><AIPlayground /></Suspense><Skills /><Experience /><About /><Contact /></>
}
