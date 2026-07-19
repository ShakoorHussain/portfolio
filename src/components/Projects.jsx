import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, FolderGit2, FileText, Shirt, Mic2, Bug, LineChart } from 'lucide-react'
import { GitHubIcon } from '../icons'

const projects = [
  {
    name: 'UniDocAI',
    Icon: FileText,
    year: '2026',
    badge: 'AI SaaS',
    description: "AI-powered SaaS platform that auto-structures university project documents (SRS, Proposal, SDS) from raw PDF input using Groq's LLaMA 3.3 70B with custom prompt engineering.",
    details: 'Supports 10+ Pakistani university templates (FAST, COMSATS, NUST, UET, LUMS) with custom DOCX generation, auto Table of Contents, secure auth, and subscription plans.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Groq API', 'LLaMA 3.3 70B'],
    links: { live: '#', github: '#' },
    highlight: true,
  },
  {
    name: 'InterviewIQ',
    Icon: Mic2,
    year: '2026',
    badge: 'Voice AI',
    description: 'AI-driven interview platform that runs fully voice-based, automated mock interviews using Deepgram Nova-2 for real-time speech-to-text and Aura-2 for natural voice responses.',
    details: 'Django backend models interview flows, candidate responses, and evaluation scoring, integrated with a responsive React frontend. Built at Recurso Lab.',
    stack: ['Django', 'React.js', 'Deepgram Nova-2', 'Deepgram Aura-2'],
    links: {},
    highlight: true,
  },
  {
    name: 'BugSentinel AI',
    Icon: Bug,
    year: '2026',
    badge: 'AI Tooling',
    description: 'AI-powered bug detection system that analyzes source code and logs to automatically flag, classify, and explain bugs — cutting manual review time.',
    details: 'Django API layer processes code/log input and returns structured, explainable bug reports rendered in a React dashboard. Built at Recurso Lab.',
    stack: ['Django', 'React.js', 'Prompt Engineering'],
    links: {},
  },
  {
    name: 'Lookify',
    Icon: Shirt,
    year: '2025 – 2026',
    badge: 'Final Year Project',
    description: 'Full-stack fashion e-commerce platform with three user roles and a Vertex AI Virtual Try-On API for photo-based outfit preview.',
    details: 'Stripe payment gateway, full product catalog, shopping cart, order lifecycle, Seller Dashboard with inventory/sales reporting, and automated email notifications via Nodemailer.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Vertex Try-On API', 'Stripe'],
    links: { github: '#' },
  },
  {
    name: 'House Price Prediction',
    Icon: LineChart,
    year: '2025',
    badge: 'ML Project',
    description: 'Machine learning model trained on 191,000+ rows from the Zameen.com dataset to predict house prices using Linear Regression, with and without PCA.',
    details: 'End-to-end pipeline: data preprocessing, cleaning, feature scaling, and visualization using Seaborn, Matplotlib, and MATLAB. Evaluated on accuracy and RMSE.',
    stack: ['Python', 'Scikit-learn', 'Linear Regression', 'PCA', 'Seaborn', 'Matplotlib'],
    links: {},
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = project.Icon
  return (
    <motion.div ref={ref} className="card"
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        padding: '28px 26px', display: 'flex', flexDirection: 'column', gap: 15, position: 'relative',
        borderColor: project.highlight ? 'var(--accent-line)' : 'var(--border)',
      }}
      whileHover={{ y: -5, borderColor: 'var(--accent-line)' }}>

      {project.highlight && (
        <div className="mono" style={{
          position: 'absolute', top: 18, right: 18, padding: '3px 10px', borderRadius: 6,
          background: 'var(--accent-dim)', border: '1px solid var(--accent-line)',
          fontSize: 10.5, fontWeight: 600, color: 'var(--accent)', letterSpacing: 0.5,
        }}>FEATURED</div>
      )}

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          background: 'var(--accent-dim)', border: '1px solid var(--accent-line)',
        }}>
          <Icon size={20} color="var(--accent)" />
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19, color: 'var(--text)' }}>{project.name}</h3>
          <div style={{ display: 'flex', gap: 8, marginTop: 5, alignItems: 'center' }}>
            <span className="tag" style={{ padding: '2px 9px', fontSize: 11 }}>{project.badge}</span>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{project.year}</span>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>{project.description}</p>
      <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--text-muted)' }}>{project.details}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {project.stack.map(t => <span key={t} className="tag" style={{ fontSize: 11.5, padding: '4px 10px' }}>{t}</span>)}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
        {project.links.live && (
          <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="focus-ring" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8,
            background: 'var(--accent)', color: '#141821',
            textDecoration: 'none', fontSize: 13, fontWeight: 600,
          }}>
            <ExternalLink size={13} /> Live Demo
          </a>
        )}
        {project.links.github && (
          <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="focus-ring" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8,
            background: 'transparent', border: '1px solid var(--border-strong)', color: 'var(--text)',
            textDecoration: 'none', fontSize: 13, fontWeight: 600,
          }}>
            <GitHubIcon size={13} /> GitHub
          </a>
        )}
        {!project.links.live && !project.links.github && (
          <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FolderGit2 size={13} /> Internal / private repo
          </span>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <section id="projects" style={{ padding: '110px 20px' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ marginBottom: 52 }}>
          <span className="eyebrow"><span className="bracket">&lt;</span>Projects<span className="bracket">/&gt;</span></span>
          <h2 className="section-title">Things I've Built</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 20 }}>
          {projects.map((p, i) => <ProjectCard key={p.name} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
