import { profile } from '../data/portfolio'

const snapshot = [
  { label: 'Role', value: profile.role, detail: 'Approximately two years building production web applications' },
  { label: 'Applied AI', value: 'RAG assessment systems', detail: 'FastAPI · OpenAI · LangChain · LlamaIndex · Qdrant' },
  { label: 'Backend engineering', value: 'APIs & processing pipelines', detail: 'Node.js · ASP.NET Core · PostgreSQL · SQL Server' },
  { label: 'Frontend engineering', value: 'Product interfaces', detail: 'React · TypeScript · Tailwind CSS' },
]

export function ProfileSnapshot() {
  return (
    <section className="profile-snapshot section-shell" aria-labelledby="snapshot-title">
      <header><p className="eyebrow"><span />30-second profile</p><h2 id="snapshot-title">What I bring to an engineering team.</h2></header>
      <div className="snapshot-grid">{snapshot.map((item, index) => <article key={item.label}><small>0{index + 1} / {item.label}</small><strong>{item.value}</strong><p>{item.detail}</p></article>)}</div>
    </section>
  )
}
