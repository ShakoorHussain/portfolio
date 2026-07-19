import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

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
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}>
        <div style={{
          background: scrolled ? 'rgba(10,13,19,0.82)' : 'rgba(10,13,19,0.35)',
          backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)',
          borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.03)'}`,
          padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'all 0.4s ease',
        }}>
          <a href="#about" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <span style={{
              width: 8, height: 8, borderRadius: 2, background: 'var(--accent)', display: 'inline-block',
              transform: 'rotate(45deg)',
            }} />
            <span style={{
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, color: 'var(--text)', letterSpacing: '-0.01em',
            }}>Shakoor<span style={{ color: 'var(--accent)' }}>.</span>dev</span>
          </a>

          <div style={{ display: 'flex', gap: 2, alignItems: 'center' }} className="nav-desktop">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="focus-ring" style={{
                padding: '8px 14px', borderRadius: 8, fontSize: 13.5, fontWeight: 500,
                fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', textDecoration: 'none', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.target.style.color = 'var(--accent)' }}
                onMouseLeave={e => { e.target.style.color = 'var(--text-secondary)' }}>
                &lt;{l}<span style={{ color: 'var(--text-muted)' }}>/</span>&gt;
              </a>
            ))}
            <a href="mailto:shakoorhussain395@gmail.com" style={{
              marginLeft: 14, padding: '9px 20px', borderRadius: 8, fontSize: 13.5, fontWeight: 600,
              fontFamily: 'var(--font-mono)',
              background: 'var(--accent)', color: '#141821', textDecoration: 'none',
            }}>Hire Me</a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="nav-mobile focus-ring"
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', color: 'var(--text)' }}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}
              style={{
                background: 'rgba(10,13,19,0.97)', backdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--border)', overflow: 'hidden',
              }}>
              <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {links.map(l => (
                  <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{
                    padding: '13px 16px', borderRadius: 10, fontSize: 15, fontWeight: 500,
                    fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', textDecoration: 'none',
                  }}>
                    &lt;{l}/&gt;
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <style>{`
        @media (max-width: 760px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; align-items: center; justify-content: center; }
        }
      `}</style>
    </>
  )
}
