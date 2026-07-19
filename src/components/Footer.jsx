import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{ padding: '40px 20px', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, color: 'var(--text)' }}>
          Shakoor<span style={{ color: 'var(--accent)' }}>.</span>dev
        </span>
        <p className="mono" style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
          Built with React + Framer Motion · Deployed on Vercel
        </p>
        <p className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>© {new Date().getFullYear()} Shakoor Hussain. All rights reserved.</p>
      </motion.div>
    </footer>
  )
}
