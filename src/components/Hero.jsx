import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Mail, ArrowDown, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../icons'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
})

const codeLines = [
  { k: 'name', v: "'Shakoor Hussain'" },
  { k: 'role', v: "'Full Stack AI Engineer'" },
  { k: 'stack', v: "['MERN', 'Django','FastAPI, 'LangChain','LangGraph','LangSmith','RAG','GraphRAG','AudioModels','n8n workflows','Vector Databases']" },
  { k: 'based_in', v: "'Lahore, Pakistan'" },
  { k: 'graduating', v: "2026" },
  { k: 'status', v: "'open_to_work'" },
]

function TerminalPanel() {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (visible >= codeLines.length) return
    const t = setTimeout(() => setVisible(v => v + 1), 260)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <motion.div {...fadeUp(0.35)} className="card" style={{
      textAlign: 'left', padding: 0, overflow: 'hidden', maxWidth: 460, margin: '0 auto',
      boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '11px 16px',
        borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)',
      }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f' }} />
        <span className="mono" style={{ marginLeft: 8, fontSize: 12, color: 'var(--text-muted)' }}>developer.json</span>
      </div>
      <div className="mono" style={{ padding: '20px 22px', fontSize: 13.5, lineHeight: 1.9 }}>
        <div style={{ color: 'var(--text-muted)' }}>const developer = {'{'}</div>
        {codeLines.map((line, i) => (
          <div key={line.k} style={{
            paddingLeft: 20, opacity: i < visible ? 1 : 0,
            transition: 'opacity 0.3s ease',
            display: 'flex', gap: 8, flexWrap: 'wrap',
          }}>
            <span style={{ color: '#e6a542' }}>{line.k}</span>
            <span style={{ color: 'var(--text-muted)' }}>:</span>
            <span style={{ color: line.k === 'status' ? 'var(--green)' : '#5b9bd9' }}>{line.v}</span>
            <span style={{ color: 'var(--text-muted)' }}>,</span>
          </div>
        ))}
        <div style={{ color: 'var(--text-muted)' }}>{'}'}</div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="about" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '140px 20px 80px',
    }}>
      <div style={{
        maxWidth: 1140, width: '100%', margin: '0 auto', display: 'grid',
        gridTemplateColumns: 'minmax(0,1.05fr) minmax(0,0.95fr)', gap: 56, alignItems: 'center',
      }} className="hero-grid">

        <div style={{ textAlign: 'left' }}>
          <motion.div {...fadeUp(0)} style={{ marginBottom: 22, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14, overflow: 'hidden', flexShrink: 0,
              border: '1px solid var(--border-strong)',
            }}>
              <img src="/mypic.jpeg" alt="Shakoor Hussain" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <span className="eyebrow" style={{ margin: 0 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--green)', display: 'inline-block', animation: 'blink 2s infinite' }} />
              Open to Opportunities
            </span>
          </motion.div>

          <motion.h1 {...fadeUp(0.1)} style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(38px, 5.6vw, 62px)',
            fontWeight: 600, lineHeight: 1.08, marginBottom: 18, letterSpacing: '-0.02em', color: 'var(--text)',
          }}>
            Shakoor Hussain-<br />
            <span style={{ color: 'var(--accent)' }}>Full Stack</span> &amp; AI Engineer
          </motion.h1>

          <motion.p {...fadeUp(0.2)} style={{
            fontSize: 16.5, lineHeight: 1.8, color: 'var(--text-secondary)', maxWidth: 520, marginBottom: 30,
          }}>
            I build production-grade MERN, Django & FastAPI applications and wire them up to real AI systems: LLM agents, RAG pipelines, and voice interfaces, rather than bolting a chatbot on top. Fresh graduate (BS Information Technology) from the University of the Punjab.
          </motion.p>

          <motion.div {...fadeUp(0.3)} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 34 }}>
            <a href="#projects" className="focus-ring" style={{
              padding: '13px 28px', borderRadius: 10, fontWeight: 600, fontSize: 14.5,
              background: 'var(--accent)', color: '#141821', textDecoration: 'none',
              transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: '0 8px 24px rgba(230,165,66,0.25)',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}>
              View Projects
            </a>
            <a href="#contact" className="focus-ring" style={{
              padding: '13px 28px', borderRadius: 10, fontWeight: 600, fontSize: 14.5,
              background: 'transparent', border: '1px solid var(--border-strong)',
              color: 'var(--text)', textDecoration: 'none', transition: 'all 0.2s',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.color = 'var(--text)' }}>
              <Mail size={16} /> Get in Touch
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.4)} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {[
              { icon: <GitHubIcon size={18} />, href: 'https://github.com/ShakoorHussain', label: 'GitHub' },
              { icon: <LinkedInIcon size={18} />, href: 'https://www.linkedin.com/in/shakoor-hussain-4a7243317?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
              { icon: <Mail size={18} />, href: 'mailto:shakoorhussain395@gmail.com', label: 'Email' },
            ].map(({ icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} className="focus-ring" style={{
                width: 42, height: 42, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--surface)', border: '1px solid var(--border)',
                color: 'var(--text-secondary)', textDecoration: 'none', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}>
                {icon}
              </a>
            ))}
            <span className="mono" style={{ fontSize: 12.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5, marginLeft: 4 }}>
              <MapPin size={13} /> Lahore, Pakistan
            </span>
          </motion.div>
        </div>

        <TerminalPanel />
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        style={{
          position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: 'var(--text-muted)',
        }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.7); } }
        section#about { position: relative; }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center !important; }
          .hero-grid > div:first-child { text-align: center !important; }
          .hero-grid p { margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </section>
  )
}
