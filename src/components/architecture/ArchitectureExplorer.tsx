import { useCallback, useMemo, useState } from 'react'
import { Background, Controls, Handle, MarkerType, Position, ReactFlow, type Node, type NodeProps } from '@xyflow/react'
import { Boxes, Database, FileOutput, RadioTower, X } from 'lucide-react'
import type { ArchitectureNode } from '../../types'

const icons = { input: RadioTower, process: Boxes, data: Database, output: FileOutput }

type SystemNodeData = ArchitectureNode & { onSelect: () => void }

function SystemNode({ data }: NodeProps<Node<SystemNodeData>>) {
  const Icon = icons[data.group]
  return <button type="button" onClick={data.onSelect} onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      data.onSelect()
    }
  }} className={`system-node node-${data.group}`} aria-label={`${data.label}. ${data.detail}`}><Handle type="target" position={Position.Left} /><Icon size={16} /><span>{data.label}</span><Handle type="source" position={Position.Right} /></button>
}

const nodeTypes = { system: SystemNode }

export function ArchitectureExplorer({ nodes, accent }: { nodes: ArchitectureNode[]; accent: string }) {
  const [selected, setSelected] = useState<ArchitectureNode | null>(nodes[0])
  const flowNodes = useMemo(() => nodes.map((node, index) => {
    const row = Math.floor(index / 3)
    const columnIndex = index % 3
    const column = row % 2 === 0 ? columnIndex : 2 - columnIndex
    return { id: node.id, type: 'system', focusable: false, position: { x: column * 275, y: row * 135 }, data: { ...node, onSelect: () => setSelected(node) } }
  }), [nodes])
  const edges = useMemo(() => nodes.slice(1).map((node, index) => ({ id: `e-${index}`, source: nodes[index].id, target: node.id, animated: true, style: { stroke: accent }, markerEnd: { type: MarkerType.ArrowClosed, color: accent } })), [nodes, accent])
  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => setSelected(node.data as ArchitectureNode), [])
  return (
    <div className="architecture" style={{ '--architecture-accent': accent } as React.CSSProperties}>
      <div className="architecture-label"><span>Conceptual architecture</span><small>Click a node to inspect · Drag to pan · Scroll to zoom</small></div>
      <div className="flow-canvas">
        <ReactFlow nodes={flowNodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={onNodeClick} fitView minZoom={.45} maxZoom={1.5} proOptions={{ hideAttribution: true }}>
          <Background color="#26323a" gap={26} size={1} /><Controls showInteractive={false} />
        </ReactFlow>
        {selected && <aside className="node-detail"><button onClick={() => setSelected(null)} aria-label="Close node details"><X size={14} /></button><small>{selected.group}</small><h3>{selected.label}</h3><p>{selected.detail}</p></aside>}
      </div>
      <div className="flow-fallback" aria-label="Architecture steps">{nodes.map((node, index) => <button key={node.id} onClick={() => setSelected(node)}><span>{index + 1}</span><div><strong>{node.label}</strong><small>{node.detail}</small></div></button>)}</div>
      <p className="concept-note">This diagram is a conceptual representation based only on verified project technologies and workflow details. It does not disclose private implementation details.</p>
    </div>
  )
}
