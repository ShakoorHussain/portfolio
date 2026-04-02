import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ padding: '40px 20px', textAlign: 'center', borderTop: '1px solid rgba(108,99,255,0.1)' }}>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <span style={{
          fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 18,
          background: 'linear-gradient(135deg, #6c63ff, #764ba2)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>Shakoor.dev</span>
        <p style={{ fontSize: 13, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 4 }}>
          Built with <Heart size={13} color="#6c63ff" fill="#6c63ff" /> using React + Framer Motion · Deployed on Vercel
        </p>
        <p style={{ fontSize: 13, color: '#c4b5fd' }}>© {new Date().getFullYear()} Shakoor Hussain. All rights reserved.</p>
      </motion.div>
    </footer>
  )
}
