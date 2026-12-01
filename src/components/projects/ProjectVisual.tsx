export function ProjectVisual({ type }: { type: string }) {
  if (type === 'reckomate-ai') return (
    <div className="project-visual ai-visual" role="img" aria-label="Portfolio illustration of an AI retrieval workflow">
      <div className="visual-label">Portfolio illustration</div><div className="ai-source"><span>Source / lecture_04</span><i /></div>
      <div className="ai-chunks"><i /><i /><i /><i /></div><div className="ai-vector"><span>vector match</span><b>0.94</b></div><div className="ai-output"><b>Q</b><span>Generated assessment</span></div>
    </div>
  )
  if (type === 'razzmatazz') return (
    <div className="project-visual restaurant-visual" role="img" aria-label="Portfolio illustration of a restaurant operations dashboard">
      <div className="visual-label">Portfolio illustration</div><div className="brand-tabs"><i /><i /><i /><i /></div><div className="order-board"><span>ORDER / 1842</span><b>₹ 1,240</b><small>4 items · ready</small></div><div className="invoice-lines"><i /><i /><i /></div><div className="barcode">|||| ||| || |||| |</div>
    </div>
  )
  return (
    <div className="project-visual doc-visual" role="img" aria-label="Portfolio illustration of a document processing pipeline">
      <div className="visual-label">Portfolio illustration</div><div className="doc-sheet"><span>日本水道協会</span><i /><i /><i /><i /></div><div className="page-count"><strong>19,842</strong><span>pages processed</span></div><div className="pipeline-track"><i /><i /><i /></div>
    </div>
  )
}
