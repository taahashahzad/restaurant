import { useState } from 'react'
import { motion } from 'framer-motion'
import BranchDivider from './BranchDivider.jsx'

const HOURS = [
  ['Mon — Thu', '5:00pm – 11:00pm'],
  ['Fri — Sat', '1:00pm – 12:00am'],
  ['Sunday', '1:00pm – 10:00pm'],
]

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="hours" style={{ background: 'var(--cream)', padding: '6.5rem 0 2rem' }}>
      <div className="container">
        <BranchDivider flip />

        <div
          id="reserve"
          className="reserve-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            marginTop: '4rem',
          }}
        >
          <div>
            <p className="eyebrow">Hours</p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                color: 'var(--olive)',
                margin: '0.5rem 0 1.8rem',
              }}
            >
              Find us at the table.
            </h2>

            <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '2.2rem' }}>
              {HOURS.map(([day, time]) => (
                <div key={day} style={{ display: 'flex', justifyContent: 'space-between', maxWidth: 360, fontSize: '0.95rem' }}>
                  <span style={{ opacity: 0.75 }}>{day}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{time}</span>
                </div>
              ))}
            </div>

            <p style={{ lineHeight: 1.8, opacity: 0.8, maxWidth: '38ch' }}>
              12 Olive Lane, Gulberg III, Lahore
              <br />
              +92 300 1234567
              <br />
              hello@verde-trattoria.com
            </p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{
              background: 'var(--ink)',
              borderRadius: '6px',
              padding: '2.4rem',
              color: 'var(--cream)',
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ textAlign: 'center', padding: '2rem 0' }}
              >
                <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.6rem', color: 'var(--gold)' }}>
                  Table requested.
                </p>
                <p style={{ opacity: 0.7, marginTop: '0.5rem' }}>
                  We'll confirm by phone within the hour.
                </p>
              </motion.div>
            ) : (
              <>
                <p className="eyebrow" style={{ color: 'var(--gold)' }}>
                  Book a table
                </p>
                <div style={{ display: 'grid', gap: '1.1rem', marginTop: '1.2rem' }}>
                  <Field label="Name" type="text" placeholder="Your name" required />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.1rem' }}>
                    <Field label="Date" type="date" required />
                    <Field label="Guests" type="number" placeholder="2" min="1" max="12" required />
                  </div>
                  <Field label="Phone" type="tel" placeholder="+92 3XX XXXXXXX" required />
                </div>
                <button
                  type="submit"
                  className="reserve-submit"
                  style={{
                    marginTop: '1.8rem',
                    width: '100%',
                    background: 'var(--gold)',
                    color: 'var(--ink)',
                    border: 'none',
                    padding: '0.95rem',
                    borderRadius: '999px',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    letterSpacing: '0.02em',
                  }}
                >
                  Request table
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>

      <style>{`
        .reserve-submit { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .reserve-submit:hover { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(201,166,107,0.3); }
        .field-input {
          background: rgba(242,237,225,0.06);
          border: 1px solid rgba(242,237,225,0.18);
          border-radius: 4px;
          padding: 0.7rem 0.8rem;
          color: var(--cream);
          font-family: var(--font-body);
          font-size: 0.9rem;
          width: 100%;
          transition: border-color 0.2s ease;
        }
        .field-input:focus { border-color: var(--gold); outline: none; }
        @media (max-width: 800px) {
          .reserve-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function Field({ label, ...props }) {
  return (
    <label style={{ display: 'grid', gap: '0.4rem', fontSize: '0.78rem', opacity: 0.8 }}>
      {label}
      <input className="field-input" {...props} />
    </label>
  )
}
