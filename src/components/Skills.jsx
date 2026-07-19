import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Layout, Server, Database, BrainCircuit, Mic2, Wrench } from 'lucide-react'

const skillGroups = [
  {
    category: 'Frontend', icon: Layout,
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'shadcn/ui', 'MUI', 'Redux Toolkit', 'Axios'],
  },
  {
    category: 'Backend', icon: Server,
    skills: ['Node.js', 'Express.js', 'Django', 'RESTful APIs', 'JWT Auth', 'Socket.io'],
  },
  {
    category: 'Databases', icon: Database,
    skills: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL', 'Schema Design'],
  },
  {
    category: 'Generative AI', icon: BrainCircuit,
    skills: ['OpenAI API', 'Anthropic API', 'Groq', 'Gemini', 'LangChain', 'LangGraph', 'LangSmith', 'RAG / GraphRAG', 'Vector DBs', 'Function Calling', 'Fine-Tuning'],
  },
  {
    category: 'Voice AI', icon: Mic2,
    skills: ['Deepgram Nova-2', 'Deepgram Aura-2', 'Real-time Speech-to-Text', 'Text-to-Speech'],
  },
  {
    category: 'Tools & Platforms', icon: Wrench,
    skills: ['Git/GitHub', 'Vercel', 'Render', 'Postman', 'Stripe', 'n8n.io', 'VS Code'],
  },
]

function SkillCard({ group, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = group.icon
  return (
    <motion.div ref={ref} className="card"
      initial={{ opacity: 0, y: 26 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ padding: '26px 24px' }}
      whileHover={{ y: -4, borderColor: 'var(--accent-line)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--accent-dim)', border: '1px solid var(--accent-line)', flexShrink: 0,
        }}>
          <Icon size={17} color="var(--accent)" />
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16.5, color: 'var(--text)' }}>{group.category}</h3>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {group.skills.map(skill => (
          <span key={skill} className="tag">{skill}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <section id="skills" style={{ padding: '110px 20px', maxWidth: 1080, margin: '0 auto' }}>
      <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }} style={{ marginBottom: 52 }}>
        <span className="eyebrow"><span className="bracket">&lt;</span>Skills<span className="bracket">/&gt;</span></span>
        <h2 className="section-title">What I Work With</h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
        {skillGroups.map((group, i) => <SkillCard key={group.category} group={group} index={i} />)}
      </div>
    </section>
  )
}
