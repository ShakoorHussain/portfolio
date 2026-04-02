import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)',
          zIndex: 1000, width: 'calc(100% - 40px)', maxWidth: 900,
        }}>
        <div style={{
          background: scrolled ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.65)',
          backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.95)', borderRadius: 50,
          padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: scrolled ? '0 8px 40px rgba(108,99,255,0.18)' : '0 4px 20px rgba(108,99,255,0.08)',
          transition: 'all 0.4s ease',
        }}>
          <span style={{
            fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 18,
            background: 'linear-gradient(135deg, #6c63ff, #764ba2)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>Shakoor.dev</span>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="nav-desktop">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{
                padding: '7px 14px', borderRadius: 50, fontSize: 14, fontWeight: 500,
                color: '#4b5563', textDecoration: 'none', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.target.style.background = 'rgba(108,99,255,0.1)'; e.target.style.color = '#6c63ff' }}
                onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#4b5563' }}>
                {l}
              </a>
            ))}
            <a href="mailto:shakoorhussain395@gmail.com" style={{
              marginLeft: 8, padding: '8px 20px', borderRadius: 50, fontSize: 14, fontWeight: 600,
              background: 'linear-gradient(135deg, #6c63ff, #764ba2)', color: '#fff', textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(108,99,255,0.35)',
            }}>Hire Me</a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="nav-mobile"
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: 5 }}>
            <div style={{ width: 22, height: 2, background: '#6c63ff', borderRadius: 2, transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
            <div style={{ width: 22, height: 2, background: '#6c63ff', borderRadius: 2, transition: 'all 0.3s',
              opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: 22, height: 2, background: '#6c63ff', borderRadius: 2, transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, y: -10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }} transition={{ duration: 0.2 }}
              style={{
                marginTop: 8, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.9)', borderRadius: 20, padding: 12,
                display: 'flex', flexDirection: 'column', gap: 2,
                boxShadow: '0 8px 32px rgba(108,99,255,0.18)',
              }}>
              {links.map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{
                  padding: '11px 16px', borderRadius: 12, fontSize: 15, fontWeight: 500,
                  color: '#4b5563', textDecoration: 'none', transition: 'all 0.15s',
                }}
                  onMouseEnter={e => { e.target.style.background = 'rgba(108,99,255,0.08)'; e.target.style.color = '#6c63ff' }}
                  onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#4b5563' }}>
                  {l}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <style>{`
        @media (max-width: 720px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </>
  )
}
