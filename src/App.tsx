import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { AppErrorBoundary } from './components/ui/AppErrorBoundary'

const Home = lazy(() => import('./pages/Home'))
const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (hash) {
        let id = hash.slice(1)
        try { id = decodeURIComponent(id) } catch { /* Keep the raw fragment. */ }
        document.getElementById(id)?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }, 80)
    return () => window.clearTimeout(timeout)
  }, [pathname, hash])
  return null
}

export default function App() {
  return <AppErrorBoundary><Shell><ScrollManager /><Suspense fallback={<div className="page-loading" role="status"><span />Loading system…</div>}><Routes><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectCaseStudy />} /><Route path="/404" element={<NotFound />} /><Route path="*" element={<NotFound />} /></Routes></Suspense></Shell></AppErrorBoundary>
}
