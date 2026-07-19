import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../icons'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  const inputStyle = {
    width: '100%', padding: '12px 15px', borderRadius: 10, fontSize: 14,
    background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
    outline: 'none', color: 'var(--text)', fontFamily: 'var(--font-body)', transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" style={{ padding: '110px 20px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ marginBottom: 52 }}>
          <span className="eyebrow"><Mail size={13} /> Contact</span>
          <h2 className="section-title">Let's Work Together</h2>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginTop: 12 }}>
            Open to full-time roles, freelance projects, and collaborations.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          <motion.div className="card" initial={{ opacity: 0, x: -26 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ padding: '30px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: 'var(--text)' }}>Get in Touch</h3>
            {[
              { Icon: Mail, text: 'shakoorhussain395@gmail.com', href: 'mailto:shakoorhussain395@gmail.com' },
              { Icon: Phone, text: '+92 327 4289189', href: 'tel:+923274289189' },
              { Icon: MapPin, text: 'Lahore, Pakistan', href: null },
            ].map(({ Icon, text, href }) => (
              <div key={text} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: 'var(--accent-dim)', border: '1px solid var(--accent-line)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={16} color="var(--accent)" />
                </div>
                {href
                  ? <a href={href} className="focus-ring" style={{ fontSize: 14, color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, wordBreak: 'break-all' }}>{text}</a>
                  : <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>{text}</span>}
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
              <p className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 500 }}>Find me online</p>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { icon: <GitHubIcon size={16} />, href: 'https://github.com/ShakoorHussain', label: 'GitHub' },
                  { icon: <LinkedInIcon size={16} />, href: 'https://www.linkedin.com/in/shakoor-hussain-4a7243317?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
                ].map(({ icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} className="focus-ring" style={{
                    width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    color: 'var(--text-secondary)', textDecoration: 'none', transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div className="card" initial={{ opacity: 0, x: 26 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ padding: '30px 28px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Shakoor Hussain' },
                { label: 'Email Address', key: 'email', type: 'email', placeholder: 'shakoor@example.com' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} value={form[f.key]} required
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Message</label>
                <textarea placeholder="Tell me about your project..." rows={4} value={form.message} required
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize: 'none' }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
              <motion.button type="submit" whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.98 }} className="focus-ring"
                style={{
                  padding: '13px', borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: sent ? 'var(--green)' : 'var(--accent)',
                  color: '#141821', fontWeight: 700, fontSize: 14.5, fontFamily: 'var(--font-display)',
                  transition: 'background 0.4s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                {sent ? <Check size={16} /> : <Send size={16} />}
                {sent ? 'Message Sent' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
