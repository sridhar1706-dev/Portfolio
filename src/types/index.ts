export type ArchitectureNode = {
  id: string
  label: string
  detail: string
  group: 'input' | 'process' | 'data' | 'output'
}

export type Project = {
  slug: string
  name: string
  category: string
  role: string
  summary: string
  recruiterSummary: string
  context: string
  challenge: string
  solution: string
  impact: string[]
  learning: string
  stack: string[]
  metrics: string[]
  accent: string
  nodes: ArchitectureNode[]
}
