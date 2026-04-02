import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award } from 'lucide-react'

const certs = [
  { name: 'Netsol Technologies - 6-Month AI/ML Certificate', icon: '🤖' },
  { name: 'Google Cybersecurity Professional Certificate', icon: '🔒' },
  { name: 'Google SQL Certificate', icon: '📊' },
  { name: 'ITU Programming Competition', icon: '🏆' },
  { name: 'TEVTA Computer Operator', icon: '💻' },
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <section id="education" style={{ padding: '100px 20px', background: 'rgba(108,99,255,0.03)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 16px', borderRadius: 50,
            background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
            fontSize: 13, fontWeight: 600, color: '#6c63ff', marginBottom: 16,
          }}><GraduationCap size={13} /> Education & Certifications</span>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 800, color: '#1a1a2e' }}>
            Academic Background
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24 }}>
          {/* Education Card */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(108,99,255,0.18)' }}
            style={{
              background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.9)', borderRadius: 24,
              padding: '32px 28px', boxShadow: '0 4px 24px rgba(108,99,255,0.1)',
            }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                background: 'linear-gradient(135deg, #6c63ff, #764ba2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <GraduationCap size={22} color="#fff" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 17, color: '#1a1a2e' }}>BS Information Technology</h3>
                <p style={{ color: '#6c63ff', fontWeight: 600, fontSize: 14, marginTop: 2 }}>University of the Punjab (PU)</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ padding: '4px 12px', borderRadius: 50, background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)', fontSize: 12, fontWeight: 600, color: '#6c63ff' }}>
                11/2022 – 06/2026
              </span>
              <span style={{ padding: '4px 12px', borderRadius: 50, background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)', fontSize: 12, fontWeight: 600, color: '#6c63ff' }}>
                📍 Lahore, Pakistan
              </span>
            </div>
            <div style={{ marginTop: 18 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#9ca3af', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>Relevant Coursework</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['Programming Fundamentals', 'OOP', 'Data Structures & Algorithms', 'Database Administration'].map(c => (
                  <span key={c} style={{
                    padding: '4px 11px', borderRadius: 50, fontSize: 12, fontWeight: 500,
                    background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(108,99,255,0.12)', color: '#4f46e5',
                  }}>{c}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.9)', borderRadius: 24,
              padding: '32px 28px', boxShadow: '0 4px 24px rgba(108,99,255,0.1)',
            }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                background: 'linear-gradient(135deg, #6c63ff, #764ba2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Award size={22} color="#fff" />
              </div>
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 17, color: '#1a1a2e' }}>Certifications</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {certs.map((cert, i) => (
                <motion.div key={cert.name}
                  initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                    borderRadius: 12, background: 'rgba(108,99,255,0.05)',
                    border: '1px solid rgba(108,99,255,0.1)',
                  }}>
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{cert.icon}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: '#374151', lineHeight: 1.4 }}>{cert.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
