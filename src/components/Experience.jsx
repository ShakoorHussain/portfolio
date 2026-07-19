import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, MapPin } from 'lucide-react'

const experiences = [
  {
    company: 'Recurso Lab',
    role: 'AI + Full Stack Developer Intern',
    period: '2026',
    location: 'Lahore, Pakistan',
    current: true,
    points: [
      'Built BugSentinel AI (Django, React) — analyzes source code and logs to automatically flag, classify, and explain bugs, cutting manual review time.',
      'Developed InterviewIQ (Django, React), an AI-driven interview platform using Deepgram Nova-2 for real-time speech-to-text and Aura-2 for natural voice responses — enabling fully voice-based, automated mock interviews.',
      'Designed backend APIs and data models in Django to manage interview flows, candidate responses, and evaluation scoring, integrated with a responsive React frontend.',
    ],
  },
  {
    company: 'Netsol Technologies Inc.',
    role: 'MERN Stack Developer Intern',
    period: '07/2025 – 08/2025',
    location: 'Lahore, Pakistan',
    points: [
      'Developed internal applications and RESTful APIs under mentor guidance.',
      'Collaborated with team members to integrate APIs into frontend modules.',
      'Strengthened backend and database design skills in a professional environment.',
    ],
  },
  {
    company: 'IT Solera Pvt. Ltd.',
    role: 'Full Stack Developer Intern',
    period: '2025',
    location: 'Lahore, Pakistan',
    points: [
      'Developed and deployed a complete Food Delivery System with three user roles (Customer, Restaurant Admin, Delivery Agent).',
      'Implemented real-time order tracking via Socket.io with map integration.',
      'Gained hands-on experience with map APIs and real-time communication.',
    ],
  },
]

function ExpCard({ exp, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref} className="card"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ padding: '30px 28px', position: 'relative', overflow: 'hidden' }}
      whileHover={{ borderColor: 'var(--accent-line)' }}>
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
        background: exp.current ? 'var(--accent)' : 'var(--border-strong)',
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 6 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: 'var(--text)' }}>{exp.role}</h3>
            {exp.current && <span className="tag" style={{ color: 'var(--accent)', borderColor: 'var(--accent-line)', background: 'var(--accent-dim)' }}>current</span>}
          </div>
          <p style={{ fontWeight: 600, color: 'var(--accent)', fontSize: 14.5, marginTop: 4 }}>{exp.company}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="tag">{exp.period}</span>
          <p className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
            <MapPin size={12} /> {exp.location}
          </p>
        </div>
      </div>
      <ul style={{ marginTop: 16, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
        {exp.points.map((pt, i) => (
          <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>→</span>
            {pt}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <section id="experience" style={{ padding: '110px 20px', background: 'var(--bg-alt)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ marginBottom: 52 }}>
          <span className="eyebrow"><Briefcase size={13} /> Experience</span>
          <h2 className="section-title">Where I've Worked</h2>
        </motion.div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {experiences.map((exp, i) => <ExpCard key={exp.company} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  )
}
