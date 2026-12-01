import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('404 — Sridhar Naik VS', 'The requested portfolio page could not be found.')
  return <section className="not-found section-shell"><span>404 / route unresolved</span><h1>This path doesn’t map to a system.</h1><p>The page may have moved, or the address may be incomplete.</p><Link className="button primary" to="/"><ArrowLeft /> Return home</Link></section>
}
