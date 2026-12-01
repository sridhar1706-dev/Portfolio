import { FormEvent, useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'

type FormState = { name: string; email: string; message: string }
type CopyStatus = 'idle' | 'copied' | 'error'
const initialForm = { name: '', email: '', message: '' }

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const [submitted, setSubmitted] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    const next: Partial<FormState> = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10) next.message = 'Add a little more detail (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length) { setSubmitted(false); return }
    setSubmitted(true)
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(`${form.message.trim()}\n\nFrom: ${form.name.trim()} <${form.email.trim()}>`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  async function copyEmail() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable')
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus('idle'), 1800)
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <section id="contact" className="contact section-shell">
      <Reveal className="contact-intro"><p className="eyebrow"><span />Contact</p><h2>Have a system worth building?</h2><p>Tell me about the product, engineering problem or AI workflow you're working through.</p><div className="contact-details"><button onClick={copyEmail} aria-describedby="copy-email-status" aria-label={`Copy ${profile.email}`}><Mail />{profile.email}{copyStatus === 'copied' ? <Check /> : <Copy />}</button><p id="copy-email-status" className={`copy-feedback ${copyStatus}`} role="status">{copyStatus === 'copied' ? 'Email copied to clipboard.' : copyStatus === 'error' ? `Copy failed. Email ${profile.email} manually.` : ''}</p><a href={profile.github} target="_blank" rel="noreferrer"><Github />github.com/sridhar1706-dev<ArrowUpRight /></a>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn<ArrowUpRight /></a>}<a href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone />{profile.phone}</a><span><MapPin />{profile.location}</span></div></Reveal>
      <Reveal className="contact-form-wrap">
        <form onSubmit={submit} noValidate>
          <div className="form-note"><i /> Opens your email client after validation. No message is sent by this website.</div>
          <label>Name<input name="name" autoComplete="name" required maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <small id="name-error" role="alert">{errors.name}</small>}</label>
          <label>Email<input name="email" type="email" inputMode="email" autoComplete="email" required maxLength={254} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <small id="email-error" role="alert">{errors.email}</small>}</label>
          <label>What are you building?<textarea name="message" rows={5} required maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />{errors.message && <small id="message-error" role="alert">{errors.message}</small>}</label>
          <button className="button primary" type="submit">Compose email <ArrowUpRight /></button>
          {submitted && <p className="form-success" role="status"><Check /> Your email application should now be open with the message prepared.</p>}
        </form>
      </Reveal>
    </section>
  )
}
