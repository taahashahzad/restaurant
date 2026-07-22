import { motion } from 'framer-motion'
import BranchDivider from './BranchDivider.jsx'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Story() {
  return (
    <section id="story" style={{ background: 'var(--cream)', padding: '7rem 0 5rem' }}>
      <div className="container story-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            position: 'relative',
            borderRadius: '4px',
            overflow: 'hidden',
            aspectRatio: '4/5',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop"
            alt="Hands rolling fresh pasta dough on a floured wooden table"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>

        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="eyebrow"
          >
            Our story
          </motion.p>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--olive)',
              margin: '0.5rem 0 1.5rem',
              lineHeight: 1.1,
            }}
          >
            Started with one table and a rolling pin.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ lineHeight: 1.8, color: 'var(--ink)', opacity: 0.85, marginBottom: '1.1rem' }}
          >
            Verde opened as a four-table pasta counter in 2019. No fryers, no
            freezer, no shortcuts — just egg dough rolled by hand each
            morning and a grill fed with olive wood. That hasn't changed.
          </motion.p>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ lineHeight: 1.8, color: 'var(--ink)', opacity: 0.85 }}
          >
            What has changed is the wine list, which turns over with the
            seasons, and the dining room, now big enough for the friends
            you'll inevitably bring back.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            style={{ display: 'flex', gap: '2.5rem', marginTop: '2.2rem' }}
          >
            {[
              ['6', 'years rolling dough'],
              ['3', 'flours in the house blend'],
              ['0', 'freezers on site'],
            ].map(([n, label]) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '2.2rem', color: 'var(--wine)' }}>
                  {n}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink)', opacity: 0.65, maxWidth: '9ch' }}>
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div style={{ marginTop: '5.5rem' }}>
        <BranchDivider />
      </div>

      <style>{`
        @media (max-width: 800px) {
          .story-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
