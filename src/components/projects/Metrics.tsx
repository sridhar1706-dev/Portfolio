import { useEffect, useRef, useState } from 'react'
import { metrics } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'

function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    let animationFrame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCount(value)
        observer.disconnect()
        return
      }
      const start = performance.now()
      const run = (now: number) => {
        const progress = Math.min((now - start) / 1100, 1)
        setCount(Math.floor(value * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) animationFrame = requestAnimationFrame(run)
      }
      animationFrame = requestAnimationFrame(run)
      observer.disconnect()
    }, { threshold: .5 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(animationFrame)
    }
  }, [value])
  return <span ref={ref} aria-hidden="true">{prefix}{count.toLocaleString('en-IN')}{suffix}</span>
}

export function Metrics() {
  return (
    <section className="metrics-wrap section-shell" aria-labelledby="metrics-title">
      <Reveal><div className="metrics-intro"><p className="eyebrow"><span />Verified impact</p><h2 id="metrics-title">Production experience with measurable scale.</h2></div></Reveal>
      <div className="metrics-grid">
        {metrics.map((metric, index) => <Reveal key={metric.label} className="metric"><small>0{index + 1}</small><strong aria-label={`${metric.prefix ?? ''}${metric.value.toLocaleString('en-IN')}${metric.suffix ?? ''}`}><Counter {...metric} /></strong><h3>{metric.label}</h3><p>{metric.context}</p></Reveal>)}
      </div>
    </section>
  )
}
