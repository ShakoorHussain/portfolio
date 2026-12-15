import { useState } from 'react'
import { Check, Copy, Send } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../icons'
import { links } from '../content'

// Set these three in Vercel (and .env.local) to send through EmailJS. The template receives
// {{name}}, {{email}} and {{message}}. Without them the form opens the visitor's own email app.
const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: publicKey } = import.meta.env
const direct = Boolean(service && template && publicKey)

const messages = {
  sent: 'Message sent. Thank you, I will reply by email.',
  opened: 'Press send in your email app to finish. If no app opened, copy my email address instead.',
  failed: `The message was not sent. Please try again or write to ${links.email}.`,
}

const problems = (d) => ({
  ...(!d.name.trim() && { name: 'Enter your name.' }),
  ...(!/^\S+@\S+\.\S+$/.test(d.email.trim()) && { email: 'Enter an email address like name@company.com.' }),
  ...(!d.message.trim() && { message: 'Write a short message.' }),
})

export default function Contact() {
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const found = problems(data)
    setErrors(found)
    setStatus('')
    const first = Object.keys(found)[0]
    if (first) return form.elements[first].focus()

    if (!direct) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`
      location.href = `mailto:${links.email}?subject=${encodeURIComponent(`Message from ${data.name}`)}&body=${encodeURIComponent(body)}`
      return setStatus('opened')
    }
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(service, template, data, { publicKey })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied('Copied')
    } catch {
      setCopied('Could not copy')
    }
    setTimeout(() => setCopied(''), 2500)
  }

  const field = (name, label, props) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div className="field">
        <label htmlFor={name}>{label}</label>
        <Tag id={name} name={name} required aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `${name}-error` : undefined} {...props} />
        {errors[name] && <p className="error" id={`${name}-error`}>{errors[name]}</p>}
      </div>
    )
  }

  return (
    <section id="contact" className="wall contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div data-reveal>
          <h2 id="contact-title">Let’s talk about your AI product</h2>
          <p className="lead">Write to me about an AI engineering role or any project on this page.</p>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <div className="row">
            <button type="button" className="btn quiet" onClick={copy}>
              {copied === 'Copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span role="status">{copied || 'Copy email'}</span>
            </button>
            <a className="btn quiet" href={links.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon size={16} /> LinkedIn</a>
            <a className="btn quiet" href={links.github} target="_blank" rel="noopener noreferrer"><GitHubIcon size={16} /> GitHub</a>
          </div>
          <p className="where"><a href={`tel:${links.phone.replaceAll(' ', '')}`}>{links.phone}</a><br />Lahore, Pakistan</p>
        </div>
        <form className="hung" noValidate onSubmit={submit} data-reveal>
          {field('name', 'Your name', { type: 'text', autoComplete: 'name' })}
          {field('email', 'Your email', { type: 'email', autoComplete: 'email' })}
          {field('message', 'Message', { rows: 5 })}
          <button type="submit" className="btn solid" disabled={status === 'sending'}>
            <Send size={16} aria-hidden="true" /> {status === 'sending' ? 'Sending…' : direct ? 'Send message' : 'Write in email app'}
          </button>
          <p className={status === 'failed' ? 'error' : 'sent'} role="status">{messages[status]}</p>
        </form>
      </div>
    </section>
  )
}
