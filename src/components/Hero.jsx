import { motion } from 'framer-motion'
import { Mail, ChevronDown } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../icons'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function Hero() {
  return (
    <section id="about" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '120px 20px 80px', flexDirection: 'column',
    }}>
      <div style={{ maxWidth: 760, width: '100%', textAlign: 'center' }}>
        <motion.div {...fadeUp(0)} style={{ marginBottom: 28, display: 'flex', justifyContent: 'center' }}>
  <div style={{
    width: 100,
    height: 100,
    borderRadius: '50%',
    overflow: 'hidden',
    boxShadow: '0 16px 48px rgba(108,99,255,0.35)',
  }}>
    <img
      src="\mypic.jpeg"   // 👈 put your image path here
      alt="Profile"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }}
    />
  </div>
</motion.div>

        <motion.div {...fadeUp(0.1)} style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 16px', borderRadius: 50,
            background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)',
            fontSize: 13, fontWeight: 600, color: '#6c63ff',
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#6c63ff', display: 'inline-block', animation: 'blink 2s infinite' }} />
            Open to Opportunities
          </span>
        </motion.div>

        <motion.h1 {...fadeUp(0.2)} style={{
          fontFamily: 'Sora, sans-serif', fontSize: 'clamp(40px, 8vw, 72px)',
          fontWeight: 800, lineHeight: 1.1, marginBottom: 16,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #6c63ff 50%, #764ba2 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>Shakoor Hussain</motion.h1>

        <motion.p {...fadeUp(0.3)} style={{ fontSize: 'clamp(18px, 3vw, 24px)', fontWeight: 500, color: '#6b7280', marginBottom: 20 }}>
          MERN Stack Developer &amp; AI/ML Enthusiast
        </motion.p>

        <motion.p {...fadeUp(0.4)} style={{ fontSize: 16, lineHeight: 1.75, color: '#6b7280', maxWidth: 560, margin: '0 auto 36px' }}>
          Motivated Software Engineer building scalable full-stack applications and AI-powered systems.
          Final year BS IT student at University of the Punjab, Lahore — passionate about solving
          real-world problems through clean code and intelligent solutions.
        </motion.p>

        <motion.div {...fadeUp(0.5)} style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          <a href="#projects" style={{
            padding: '14px 32px', borderRadius: 50, fontWeight: 600, fontSize: 15,
            background: 'linear-gradient(135deg, #6c63ff, #764ba2)', color: '#fff', textDecoration: 'none',
            boxShadow: '0 8px 28px rgba(108,99,255,0.4)', transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(108,99,255,0.5)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(108,99,255,0.4)' }}>
            View Projects
          </a>
          <a href="#contact" style={{
            padding: '14px 32px', borderRadius: 50, fontWeight: 600, fontSize: 15,
            background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(108,99,255,0.25)',
            color: '#6c63ff', textDecoration: 'none', backdropFilter: 'blur(12px)', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(108,99,255,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.8)' }}>
            Get in Touch
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.6)} style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 64 }}>
          {[
            { icon: <GitHubIcon size={20} />, href: 'https://github.com/ShakoorHussain', label: 'GitHub' },
            { icon: <LinkedInIcon size={20} />, href: 'https://www.linkedin.com/in/shakoor-hussain-4a7243317?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
            { icon: <Mail size={20} />, href: 'mailto:shakoorhussain395@gmail.com', label: 'Email' },
          ].map(({ icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} style={{
              width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(108,99,255,0.2)',
              color: '#6c63ff', textDecoration: 'none', transition: 'all 0.25s', backdropFilter: 'blur(12px)',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(108,99,255,0.3)'; e.currentTarget.style.background = '#6c63ff'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = 'rgba(255,255,255,0.8)'; e.currentTarget.style.color = '#6c63ff' }}>
              {icon}
            </a>
          ))}
        </motion.div>

        <motion.div {...fadeUp(0.7)} style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { label: 'Projects Built', value: '10+' },
            { label: 'Internships', value: '2' },
            { label: 'Certifications', value: '5+' },
            { label: 'Graduating', value: '2026' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: 'rgba(255,255,255,0.72)', backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.9)', borderRadius: 16,
              padding: '18px 28px', textAlign: 'center',
              boxShadow: '0 4px 20px rgba(108,99,255,0.1)', minWidth: 110,
            }}>
              <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 26, fontWeight: 800, color: '#6c63ff' }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: '#9ca3af', fontWeight: 500, marginTop: 2 }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        style={{ marginTop: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: '#c4b5fd' }}>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.7); } }
      `}</style>
    </section>
  )
}
