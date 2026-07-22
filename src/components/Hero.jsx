import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}
    >
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(180deg, rgba(27,27,22,0.15) 0%, rgba(27,27,22,0.75) 100%), url(https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingBottom: 'clamp(3rem, 8vw, 6rem)',
          paddingTop: '9rem',
          width: '100%',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="eyebrow"
          style={{ color: 'var(--gold)' }}
        >
          Est. in a Lahore side street — pasta made daily
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 500,
            color: 'var(--cream)',
            fontSize: 'clamp(3rem, 9vw, 6.5rem)',
            lineHeight: 0.98,
            margin: '0.6rem 0 1.4rem',
            maxWidth: '14ch',
          }}
        >
          Slow food, <br /> quick joy.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          style={{
            color: 'var(--cream-dim)',
            maxWidth: '38ch',
            fontSize: '1.05rem',
            lineHeight: 1.6,
            marginBottom: '2.2rem',
          }}
        >
          Fresh pasta rolled every morning, a wood grill for whatever's in
          season, and a short wine list that changes with it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <a
            href="#reserve"
            style={{
              background: 'var(--gold)',
              color: 'var(--ink)',
              padding: '0.9rem 1.9rem',
              borderRadius: '999px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              letterSpacing: '0.02em',
              fontWeight: 500,
            }}
            className="hero-btn-primary"
          >
            Reserve a table
          </a>
          <a
            href="#menu"
            style={{
              border: '1px solid rgba(242,237,225,0.5)',
              color: 'var(--cream)',
              padding: '0.9rem 1.9rem',
              borderRadius: '999px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              letterSpacing: '0.02em',
            }}
            className="hero-btn-secondary"
          >
            See the menu
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        style={{
          position: 'absolute',
          right: 'clamp(1rem, 4vw, 3rem)',
          bottom: '2.4rem',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          color: 'var(--cream-dim)',
        }}
      >
        <span
          style={{
            width: 30,
            height: 1,
            background: 'var(--cream-dim)',
            display: 'inline-block',
          }}
          className="scroll-line"
        />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.15em' }}>
          SCROLL
        </span>
      </motion.div>

      <style>{`
        .hero-btn-primary { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .hero-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(201,166,107,0.35); }
        .hero-btn-secondary { transition: background 0.25s ease, border-color 0.25s ease; }
        .hero-btn-secondary:hover { background: rgba(242,237,225,0.12); border-color: var(--cream); }
        .scroll-line { animation: scrollpulse 2.2s ease-in-out infinite; transform-origin: left; }
        @keyframes scrollpulse {
          0%, 100% { transform: scaleX(0.6); opacity: 0.5; }
          50% { transform: scaleX(1); opacity: 1; }
        }
      `}</style>
    </section>
  )
}
