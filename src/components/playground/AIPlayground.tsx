import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { AudioLines, Check, ChevronRight, CircleStop, Play, RotateCcw, Video, Youtube } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const sourceData = {
  Audio: 'Retrieval-augmented generation combines search with language generation. A query retrieves relevant passages before the model creates an answer.',
  Video: 'Embeddings represent semantic meaning as vectors. Similar concepts appear close together, enabling systems to retrieve evidence by meaning.',
  YouTube: 'Grounded generation supplies selected source context to a model. Clear instructions and structured output constraints improve assessment quality.',
}

const stageNames = ['Extract', 'Chunk', 'Embed', 'Retrieve', 'Prompt', 'Generate']
const stageCopy = [
  'Transcribing and normalizing sample content', 'Splitting text into retrieval-sized passages', 'Creating deterministic vector representations',
  'Ranking passages against the assessment query', 'Assembling evidence and output constraints', 'Producing source-grounded sample questions',
]

export function AIPlayground() {
  const reduceMotion = useReducedMotion()
  const [source, setSource] = useState<keyof typeof sourceData>('Audio')
  const [stage, setStage] = useState(-1)
  const [running, setRunning] = useState(false)
  const content = sourceData[source]
  const chunks = useMemo(() => content.split('. ').map((text) => text.replace(/\.$/, '') + '.'), [content])

  useEffect(() => {
    if (!running) return
    const timeout = window.setTimeout(() => setStage((value) => {
      const next = value + 1
      if (next >= stageNames.length - 1) setRunning(false)
      return next
    }), reduceMotion ? 80 : 650)
    return () => window.clearTimeout(timeout)
  }, [stage, running, reduceMotion])

  function run() { setStage(0); setRunning(true) }
  function reset() { setStage(-1); setRunning(false) }
  function choose(next: keyof typeof sourceData) { setSource(next); reset() }

  return (
    <section id="ai-playground" className="playground section-shell">
      <Reveal><SectionHeading eyebrow="AI playground" title="Watch a grounded assessment pipeline think." text="A deterministic frontend demonstration of the retrieval and generation workflow used in AI assessment systems." /></Reveal>
      <Reveal className="demo-notice"><CircleStop size={16} /><p><strong>Interactive demo using sample data.</strong> This is a simulation of the pipeline, not a live production AI request.</p></Reveal>
      <div className="playground-grid">
        <Reveal className="source-panel">
          <div className="panel-head"><span>01</span><h3>Choose source</h3></div>
          <div className="source-tabs" role="group" aria-label="Demo source type">
            {(['Audio', 'Video', 'YouTube'] as const).map((item) => <button key={item} aria-pressed={source === item} className={source === item ? 'active' : ''} onClick={() => choose(item)}>{item === 'Audio' ? <AudioLines /> : item === 'Video' ? <Video /> : <Youtube />}{item}</button>)}
          </div>
          <div className="demo-file"><div className="waveform">{Array.from({ length: 32 }).map((_, i) => <i key={i} style={{ height: `${8 + (i * 7) % 27}px` }} />)}</div><div><span>demo_{source.toLowerCase()}.sample</span><small>Sample educational content · 00:42</small></div></div>
          <button className="button primary run-button" onClick={running ? reset : run}>{running ? <><RotateCcw size={16} /> Reset pipeline</> : <><Play size={16} /> Run simulation</>}</button>
        </Reveal>
        <Reveal className="pipeline-panel" >
          <div className="panel-head"><span>02</span><h3>Pipeline trace</h3><small>{stage < 0 ? 'idle' : running ? 'processing' : 'complete'}</small></div>
          <div className="pipeline-stages" aria-live="polite">
            {stageNames.map((name, index) => <div key={name} className={`pipeline-stage ${stage === index && running ? 'current' : ''} ${stage >= index ? 'done' : ''}`}><div>{stage > index || (!running && stage === index) ? <Check /> : <span>{index + 1}</span>}</div><section><strong>{name}</strong><small>{stage >= index ? stageCopy[index] : 'Waiting for previous stage'}</small></section>{index < stageNames.length - 1 && <ChevronRight />}</div>)}
          </div>
        </Reveal>
      </div>
      <Reveal className="playground-output">
        <div className="output-column"><div className="panel-head"><span>03</span><h3>Source evidence</h3></div>{stage >= 0 ? <><p className="extracted">{content}</p><div className="chunk-list">{chunks.map((chunk, index) => <span key={chunk} className={stage >= 1 ? 'visible' : ''}><b>C{index + 1}</b>{chunk}</span>)}</div></> : <Empty text="Run the simulation to inspect extracted demo content and chunks." />}</div>
        <div className="output-column"><div className="panel-head"><span>04</span><h3>Retrieved context</h3></div>{stage >= 3 ? <><div className="retrieval-score"><span>Top semantic match</span><strong>0.94</strong></div><blockquote>“{chunks[0]}”</blockquote><p className="grounding"><Check /> The sample answer is constrained to this retrieved passage.</p></> : <Empty text="Retrieved evidence and source-grounding details will appear here." />}</div>
        <div className="output-column question-output"><div className="panel-head"><span>05</span><h3>Generated MCQ</h3></div>{stage >= 5 ? <><p className="question">What is the purpose of retrieval in a grounded generation workflow?</p>{['To locate relevant source evidence', 'To compress the model', 'To replace the source content', 'To generate random examples'].map((answer, index) => <div className={`answer ${index === 0 ? 'correct' : ''}`} key={answer}><span>{String.fromCharCode(65 + index)}</span>{answer}{index === 0 && <Check />}</div>)}<small className="rationale">Grounding: Answer A is supported directly by retrieved demo content.</small></> : <Empty text="A deterministic sample question will appear after generation." />}</div>
      </Reveal>
    </section>
  )
}

function Empty({ text }: { text: string }) { return <div className="output-empty"><span>Awaiting pipeline</span><p>{text}</p></div> }
