import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skillGroups = [
  {
    category: 'Frontend', emoji: '🎨',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'shadcn/ui', 'MUI', 'Redux Toolkit', 'Axios']
  },
  {
    category: 'Backend', emoji: '⚙️',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'Socket.io']
  },
  {
    category: 'Databases', emoji: '🗄️',
    skills: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL', 'Schema Design']
  },
  {
    category: 'AI & Tools', emoji: '🤖',
    skills: ['Groq API', 'Gemini API', 'Hugging Face', 'Stripe', 'Prompt Engineering', 'GitHub', 'Vercel', 'Render']
  },
  {
    category: 'Soft Skills', emoji: '💡',
    skills: ['Team Collaboration', 'Problem Solving', 'Adaptability', 'Time Management', 'Communication']
  },
]

function SkillCard({ group, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.9)', borderRadius: 20,
        padding: '28px 24px', boxShadow: '0 4px 24px rgba(108,99,255,0.1)',
        transition: 'transform 0.25s, box-shadow 0.25s',
      }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(108,99,255,0.18)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <span style={{ fontSize: 24 }}>{group.emoji}</span>
        <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 17, color: '#1a1a2e' }}>{group.category}</h3>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {group.skills.map(skill => (
          <span key={skill} style={{
            padding: '5px 13px', borderRadius: 50, fontSize: 13, fontWeight: 500,
            background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.18)',
            color: '#4f46e5',
          }}>{skill}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <section id="skills" style={{ padding: '100px 20px', maxWidth: 960, margin: '0 auto' }}>
      <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
        <span style={{
          display: 'inline-block', padding: '5px 16px', borderRadius: 50,
          background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
          fontSize: 13, fontWeight: 600, color: '#6c63ff', marginBottom: 16,
        }}>Skills & Technologies</span>
        <h2 style={{
          fontFamily: 'Sora, sans-serif', fontSize: 'clamp(28px, 5vw, 44px)',
          fontWeight: 800, color: '#1a1a2e', lineHeight: 1.2,
        }}>What I Work With</h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 20,
      }}>
        {skillGroups.map((group, i) => <SkillCard key={group.category} group={group} index={i} />)}
      </div>
    </section>
  )
}
