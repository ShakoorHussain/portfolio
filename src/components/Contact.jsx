import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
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
    width: '100%', padding: '12px 16px', borderRadius: 12, fontSize: 14,
    background: 'rgba(108,99,255,0.05)', border: '1px solid rgba(108,99,255,0.2)',
    outline: 'none', color: '#1a1a2e', fontFamily: 'DM Sans, sans-serif', transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" style={{ padding: '100px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 16px', borderRadius: 50,
            background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
            fontSize: 13, fontWeight: 600, color: '#6c63ff', marginBottom: 16,
          }}><Mail size={13} /> Contact</span>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 800, color: '#1a1a2e' }}>
            Let's Work Together
          </h2>
          <p style={{ fontSize: 15, color: '#6b7280', marginTop: 12 }}>
            Open to full-time roles, freelance projects, and collaborations.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.9)', borderRadius: 24,
              padding: '32px 28px', boxShadow: '0 4px 24px rgba(108,99,255,0.1)',
              display: 'flex', flexDirection: 'column', gap: 20,
            }}>
            <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 18, color: '#1a1a2e' }}>Get in Touch</h3>
            {[
              { Icon: Mail, text: 'shakoorhussain395@gmail.com', href: 'mailto:shakoorhussain395@gmail.com' },
              { Icon: Phone, text: '+92 327 4289189', href: 'tel:+923274289189' },
              { Icon: MapPin, text: 'Lahore, Pakistan', href: null },
            ].map(({ Icon, text, href }) => (
              <div key={text} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                  background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={17} color="#6c63ff" />
                </div>
                {href
                  ? <a href={href} style={{ fontSize: 14, color: '#4b5563', textDecoration: 'none', fontWeight: 500, wordBreak: 'break-all' }}>{text}</a>
                  : <span style={{ fontSize: 14, color: '#4b5563', fontWeight: 500 }}>{text}</span>}
              </div>
            ))}
            <div style={{ borderTop: '1px solid rgba(108,99,255,0.1)', paddingTop: 20 }}>
              <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 12, fontWeight: 500 }}>Find me online</p>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { icon: <GitHubIcon size={17} />, href: 'https://github.com/ShakoorHussain', label: 'GitHub' },
                  { icon: <LinkedInIcon size={17} />, href: 'https://www.linkedin.com/in/shakoor-hussain-4a7243317?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
                ].map(({ icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} style={{
                    width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
                    color: '#6c63ff', textDecoration: 'none', transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#6c63ff'; e.currentTarget.style.color = '#fff' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(108,99,255,0.1)'; e.currentTarget.style.color = '#6c63ff' }}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.9)', borderRadius: 24,
              padding: '32px 28px', boxShadow: '0 4px 24px rgba(108,99,255,0.1)',
            }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Shakoor Hussain' },
                { label: 'Email Address', key: 'email', type: 'email', placeholder: 'shakoor@example.com' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} value={form[f.key]} required
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#6c63ff'}
                    onBlur={e => e.target.style.borderColor = 'rgba(108,99,255,0.2)'}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Message</label>
                <textarea placeholder="Tell me about your project..." rows={4} value={form.message} required
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize: 'none' }}
                  onFocus={e => e.target.style.borderColor = '#6c63ff'}
                  onBlur={e => e.target.style.borderColor = 'rgba(108,99,255,0.2)'}
                />
              </div>
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                style={{
                  padding: '14px', borderRadius: 12, border: 'none', cursor: 'pointer',
                  background: sent ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #6c63ff, #764ba2)',
                  color: '#fff', fontWeight: 700, fontSize: 15, fontFamily: 'Sora, sans-serif',
                  boxShadow: '0 6px 20px rgba(108,99,255,0.4)', transition: 'background 0.4s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                <Send size={16} />
                {sent ? 'Message Sent! ✓' : 'Send Message'}
              </motion.button>
              <p style={{ fontSize: 12, color: '#9ca3af', textAlign: 'center' }}>
                💡 Connect <strong>EmailJS</strong> or <strong>Formspree</strong> for real submissions
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
