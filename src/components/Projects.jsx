import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Sparkles } from 'lucide-react'
import { GitHubIcon } from '../icons'

const projects = [
  {
    name: 'UniDocAI',
    emoji: '📄',
    year: '2026',
    badge: 'AI-Powered SaaS',
    description: 'AI-powered SaaS platform that auto-structures university project documents (SRS, Proposal, SDS) from raw PDF input using Groq\'s LLaMA 3.3 70B with custom prompt engineering.',
    details: 'Supports 10+ Pakistani university templates (FAST, COMSATS, NUST, UET, LUMS) with custom DOCX generation, auto Table of Contents, secure auth, and subscription plans.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Groq AI', 'LLaMA 3.3 70B'],
    links: { live: '#', github: '#' },
    highlight: true,
  },
  {
    name: 'Lookify',
    emoji: '👗',
    year: '2025–2026',
    badge: 'Final Year Project',
    description: 'Full-stack fashion e-commerce platform with three user roles and Vertex Virtual Try-On API for photo-based outfit preview.',
    details: 'Features Stripe payment gateway, complete product catalog, shopping cart, order lifecycle, Seller Dashboard with inventory and sales reporting, and automated email notifications.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Vertex Try-On API', 'Stripe'],
    links: { github: '#' },
  },
  {
    name: 'House Price Prediction',
    emoji: '🏠',
    year: '2025',
    badge: 'ML Project',
    description: 'Machine learning model trained on 191,000+ rows from the Zameen.com dataset to predict house prices using Linear Regression with and without PCA.',
    details: 'End-to-end pipeline: data preprocessing, cleaning, feature scaling, and visualization using Seaborn, Matplotlib, and MATLAB. Evaluated accuracy and RMSE.',
    stack: ['Python', 'Scikit-learn', 'Linear Regression', 'PCA', 'Seaborn', 'Matplotlib'],
    links: {},
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: project.highlight
          ? 'linear-gradient(135deg, rgba(108,99,255,0.12), rgba(118,75,162,0.08))'
          : 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(24px)',
        border: project.highlight
          ? '1px solid rgba(108,99,255,0.3)'
          : '1px solid rgba(255,255,255,0.9)',
        borderRadius: 24, padding: '32px 28px',
        boxShadow: project.highlight
          ? '0 8px 40px rgba(108,99,255,0.2)'
          : '0 4px 24px rgba(108,99,255,0.1)',
        display: 'flex', flexDirection: 'column', gap: 16,
        position: 'relative',
      }}
      whileHover={{ y: -5, boxShadow: '0 16px 50px rgba(108,99,255,0.25)' }}>

      {project.highlight && (
        <div style={{
          position: 'absolute', top: 16, right: 16,
          padding: '3px 10px', borderRadius: 50,
          background: 'linear-gradient(135deg, #6c63ff, #764ba2)',
          fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: 0.5,
        }}>⭐ FEATURED</div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 32 }}>{project.emoji}</span>
        <div>
          <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 20, color: '#1a1a2e' }}>{project.name}</h3>
          <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center' }}>
            <span style={{
              padding: '2px 10px', borderRadius: 50, fontSize: 11, fontWeight: 600,
              background: 'rgba(108,99,255,0.12)', color: '#6c63ff',
            }}>{project.badge}</span>
            <span style={{ fontSize: 12, color: '#9ca3af' }}>{project.year}</span>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 14, lineHeight: 1.7, color: '#6b7280' }}>{project.description}</p>
      <p style={{ fontSize: 13, lineHeight: 1.6, color: '#9ca3af' }}>{project.details}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {project.stack.map(t => (
          <span key={t} style={{
            padding: '4px 11px', borderRadius: 50, fontSize: 12, fontWeight: 500,
            background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(108,99,255,0.15)', color: '#4f46e5',
          }}>{t}</span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
        {project.links.live && (
          <a href={project.links.live} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 18px', borderRadius: 50,
            background: 'linear-gradient(135deg, #6c63ff, #764ba2)', color: '#fff',
            textDecoration: 'none', fontSize: 13, fontWeight: 600,
            boxShadow: '0 4px 14px rgba(108,99,255,0.35)',
          }}>
            <ExternalLink size={13} /> Live Demo
          </a>
        )}
        {project.links.github && (
          <a href={project.links.github} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 18px', borderRadius: 50,
            background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(108,99,255,0.25)', color: '#6c63ff',
            textDecoration: 'none', fontSize: 13, fontWeight: 600,
          }}>
            <GitHubIcon size={13} /> GitHub
          </a>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <section id="projects" style={{ padding: '100px 20px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 16px', borderRadius: 50,
            background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
            fontSize: 13, fontWeight: 600, color: '#6c63ff', marginBottom: 16,
          }}><Sparkles size={13} /> Projects</span>
          <h2 style={{
            fontFamily: 'Sora, sans-serif', fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: 800, color: '#1a1a2e',
          }}>Things I've Built</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {projects.map((p, i) => <ProjectCard key={p.name} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
