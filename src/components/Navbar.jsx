import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LINKS = [
  { href: '#story', label: 'Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#hours', label: 'Hours' },
  { href: '#reserve', label: 'Reserve' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: scrolled ? 'rgba(242,237,225,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(27,27,22,0.08)' : '1px solid transparent',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
    >
      <nav
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 76,
        }}
      >
        <a
          href="#top"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.5rem',
            fontWeight: 500,
            letterSpacing: '0.02em',
            color: 'var(--olive)',
            textDecoration: 'none',
          }}
        >
          Verde
        </a>

        <div style={{ display: 'flex', gap: '2.25rem' }} className="nav-links-desktop">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                textDecoration: 'none',
                fontSize: '0.85rem',
                letterSpacing: '0.03em',
                color: 'var(--ink)',
                position: 'relative',
              }}
              className="nav-link"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#reserve"
          className="nav-cta-desktop"
          style={{
            border: '1px solid var(--olive)',
            padding: '0.55rem 1.3rem',
            borderRadius: '999px',
            fontSize: '0.8rem',
            letterSpacing: '0.03em',
            textDecoration: 'none',
            color: 'var(--olive)',
            transition: 'background 0.25s ease, color 0.25s ease',
          }}
        >
          Book a table
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            flexDirection: 'column',
            gap: 5,
            padding: 6,
          }}
        >
          <span style={{ width: 22, height: 2, background: 'var(--ink)' }} />
          <span style={{ width: 22, height: 2, background: 'var(--ink)' }} />
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          style={{
            background: 'var(--cream)',
            borderTop: '1px solid rgba(27,27,22,0.08)',
          }}
          className="mobile-menu"
        >
          <div style={{ display: 'flex', flexDirection: 'column', padding: '1rem 1.5rem 1.5rem', gap: '1rem' }}>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ textDecoration: 'none', color: 'var(--ink)' }}>
                {l.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}

      <style>{`
        .nav-link { transition: color 0.2s ease; }
        .nav-link:hover { color: var(--wine); }
        .nav-cta-desktop:hover { background: var(--olive); color: var(--cream); }
        @media (max-width: 820px) {
          .nav-links-desktop, .nav-cta-desktop { display: none !important; }
          .nav-toggle { display: flex !important; }
        }
        @media (min-width: 821px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </motion.header>
  )
}
