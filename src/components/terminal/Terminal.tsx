import { FormEvent, useRef, useState } from 'react'
import { TerminalSquare } from 'lucide-react'
import { profile, projects, skillGroups } from '../../data/portfolio'

type Entry = { command: string; output: string }

const outputs: Record<string, string> = {
  help: 'Commands: about, projects, skills, ai, contact, github, resume, clear',
  about: `${profile.name} — ${profile.role} based in ${profile.location}.`,
  projects: projects.map((project) => project.name).join(' · '),
  skills: skillGroups.map((group) => group.name).join(' · '),
  ai: 'RAG · Embeddings · Vector retrieval · LangChain · LlamaIndex · Prompt engineering',
  contact: `${profile.email} · ${profile.location}`,
}

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([{ command: 'profile', output: 'Full Stack & AI Engineer · React · FastAPI · ASP.NET Core · RAG. Type “help” to explore.' }])
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  function execute(raw: string) {
    const command = raw.trim().toLowerCase()
    if (!command) return
    if (command === 'clear') { setEntries([]); setValue(''); return }
    if (command === 'github') window.open(profile.github, '_blank', 'noopener,noreferrer')
    if (command === 'resume') window.open('/SridharNaik_Resume-AI.pdf', '_blank', 'noopener,noreferrer')
    const output = outputs[command] ?? (command === 'github' ? 'Opening GitHub profile…' : command === 'resume' ? 'Opening résumé…' : `Command not found: ${command}. Try “help”.`)
    setEntries((current) => [...current, { command, output }].slice(-6))
    setValue('')
  }

  function submit(event: FormEvent) { event.preventDefault(); execute(value) }

  return (
    <section className="terminal" aria-label="Interactive portfolio terminal" onClick={() => inputRef.current?.focus()}>
      <header className="terminal-bar"><div><i /><i /><i /></div><span><TerminalSquare size={14} /> sridhar@portfolio</span><small>interactive</small></header>
      <div className="terminal-body" aria-live="polite">
        {entries.map((entry, index) => <div className="terminal-entry" key={`${entry.command}-${index}`}><p><b>~</b> <span>$</span> {entry.command}</p><div>{entry.output}</div></div>)}
        <form onSubmit={submit} className="terminal-prompt">
          <label htmlFor="terminal-command" className="sr-only">Terminal command</label><b>~</b><span>$</span>
          <input ref={inputRef} id="terminal-command" value={value} onChange={(e) => setValue(e.target.value)} maxLength={80} aria-describedby="terminal-help" autoComplete="off" spellCheck={false} placeholder="type a command…" />
          <span id="terminal-help" className="sr-only">Type help to list available commands, then press Enter.</span>
        </form>
      </div>
    </section>
  )
}
