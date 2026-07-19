import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, ShieldCheck, Database, Trophy, MonitorCog, Sparkles } from 'lucide-react'

const certs = [
  { name: 'Generative AI Bootcamp — LangChain, LangGraph, RAG, Fine-Tuning', icon: Sparkles },
  { name: 'Netsol Technologies — 6-Month AI/ML Certificate', icon: MonitorCog },
  { name: 'Google Cybersecurity Professional Certificate', icon: ShieldCheck },
  { name: 'Google SQL Certificate', icon: Database },
  { name: 'ITU Programming Competition Participant', icon: Trophy },
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <section id="education" style={{ padding: '110px 20px', background: 'var(--bg-alt)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ marginBottom: 52 }}>
          <span className="eyebrow"><GraduationCap size={13} /> Education & Certifications</span>
          <h2 className="section-title">Academic Background</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20 }}>
          <motion.div className="card" initial={{ opacity: 0, x: -26 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ borderColor: 'var(--accent-line)' }}
            style={{ padding: '30px 28px' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 18 }}>
              <div style={{
                width: 46, height: 46, borderRadius: 12, flexShrink: 0,
                background: 'var(--accent-dim)', border: '1px solid var(--accent-line)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <GraduationCap size={20} color="var(--accent)" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, color: 'var(--text)' }}>BS Information Technology</h3>
                <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: 14, marginTop: 2 }}>University of the Punjab (PU)</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="tag">11/2022 – 06/2026</span>
              <span className="tag">Lahore, Pakistan</span>
            </div>
            <div style={{ marginTop: 20 }}>
              <p className="mono" style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.6 }}>Relevant Coursework</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['Programming Fundamentals', 'OOP', 'Data Structures & Algorithms', 'Database Administration'].map(c => (
                  <span key={c} className="tag" style={{ fontSize: 11.5 }}>{c}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div className="card" initial={{ opacity: 0, x: 26 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ padding: '30px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{
                width: 46, height: 46, borderRadius: 12, flexShrink: 0,
                background: 'var(--accent-dim)', border: '1px solid var(--accent-line)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Award size={20} color="var(--accent)" />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, color: 'var(--text)' }}>Certifications</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {certs.map((cert, i) => {
                const Icon = cert.icon
                return (
                  <motion.div key={cert.name}
                    initial={{ opacity: 0, x: 16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.3 + i * 0.06 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px',
                      borderRadius: 10, background: 'rgba(255,255,255,0.025)',
                      border: '1px solid var(--border)',
                    }}>
                    <Icon size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{cert.name}</span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
