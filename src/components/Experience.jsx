import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'

const experiences = [
  {
    company: 'Netsol Technologies Inc.',
    role: 'MERN Stack Developer Intern',
    period: '07/2025 – 08/2025',
    location: 'Lahore, Pakistan',
    points: [
      'Developed internal applications and RESTful APIs under mentor guidance.',
      'Collaborated with team members to integrate APIs into frontend modules.',
      'Strengthened backend and database design skills in a professional environment.',
    ]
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
    ]
  },
]

function ExpCard({ exp, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.9)', borderRadius: 20,
        padding: '32px 28px', boxShadow: '0 4px 24px rgba(108,99,255,0.1)',
        position: 'relative', overflow: 'hidden',
      }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(108,99,255,0.18)' }}>
      {/* Accent line */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 4,
        background: 'linear-gradient(180deg, #6c63ff, #764ba2)', borderRadius: '20px 0 0 20px',
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
        <div>
          <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 18, color: '#1a1a2e', marginBottom: 4 }}>{exp.role}</h3>
          <p style={{ fontWeight: 600, color: '#6c63ff', fontSize: 15 }}>{exp.company}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{
            padding: '4px 12px', borderRadius: 50, background: 'rgba(108,99,255,0.1)',
            border: '1px solid rgba(108,99,255,0.2)', fontSize: 12, fontWeight: 600, color: '#6c63ff',
          }}>{exp.period}</span>
          <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 6 }}>📍 {exp.location}</p>
        </div>
      </div>
      <ul style={{ marginTop: 16, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {exp.points.map((pt, i) => (
          <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14, lineHeight: 1.65, color: '#6b7280' }}>
            <span style={{ color: '#a78bfa', fontWeight: 700, flexShrink: 0 }}>→</span>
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
    <section id="experience" style={{ padding: '100px 20px', background: 'rgba(108,99,255,0.03)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 16px', borderRadius: 50,
            background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
            fontSize: 13, fontWeight: 600, color: '#6c63ff', marginBottom: 16,
          }}><Briefcase size={13} /> Experience</span>
          <h2 style={{
            fontFamily: 'Sora, sans-serif', fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: 800, color: '#1a1a2e',
          }}>Where I've Worked</h2>
        </motion.div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {experiences.map((exp, i) => <ExpCard key={exp.company} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  )
}
