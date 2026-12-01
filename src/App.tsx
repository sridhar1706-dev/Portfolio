import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Shell } from './components/layout/Shell'

const Home = lazy(() => import('./pages/Home'))
const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50)
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return <Shell><ScrollManager /><Suspense fallback={<div className="page-loading"><span />Loading system…</div>}><Routes><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectCaseStudy />} /><Route path="/404" element={<NotFound />} /><Route path="*" element={<NotFound />} /></Routes></Suspense></Shell>
}
