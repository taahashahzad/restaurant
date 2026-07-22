import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const MENU = {
  Antipasti: [
    { name: 'Burrata, roasted grape, walnut oil', price: 1450 },
    { name: 'Beef carpaccio, capers, parmesan', price: 1650 },
    { name: 'Grilled octopus, white bean, chili', price: 1950 },
    { name: 'Market greens, pear, aged pecorino', price: 1250 },
  ],
  Pasta: [
    { name: 'Tagliatelle, slow beef ragù', price: 2100 },
    { name: 'Cacio e pepe, cracked pepper', price: 1750 },
    { name: 'Saffron risotto, crab, lemon', price: 2650 },
    { name: 'Pappardelle, wild mushroom, thyme', price: 2050 },
  ],
  Secondi: [
    { name: 'Olive-wood grilled branzino', price: 3100 },
    { name: 'Lamb chops, salsa verde', price: 3450 },
    { name: 'Chicken al mattone, lemon jus', price: 2600 },
    { name: 'Grilled vegetable plate, romesco', price: 1900 },
  ],
  Dolci: [
    { name: 'Tiramisu, espresso, cocoa', price: 950 },
    { name: 'Olive oil cake, citrus glaze', price: 850 },
    { name: 'Panna cotta, blood orange', price: 900 },
  ],
}

const CATEGORIES = Object.keys(MENU)

export default function Menu() {
  const [active, setActive] = useState(CATEGORIES[1])

  return (
    <section id="menu" style={{ background: 'var(--olive)', padding: '6.5rem 0', color: 'var(--cream)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="eyebrow" style={{ color: 'var(--gold)' }}>
            The menu
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
              margin: '0.5rem 0',
            }}
          >
            What's on tonight
          </h2>
          <p style={{ opacity: 0.7, maxWidth: '46ch', margin: '0 auto' }}>
            A short list, changed with the season. Prices in PKR.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '3rem',
            flexWrap: 'wrap',
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              style={{
                position: 'relative',
                background: 'none',
                border: 'none',
                color: active === cat ? 'var(--gold)' : 'rgba(242,237,225,0.6)',
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '1.15rem',
                padding: '0.5rem 1.1rem',
                transition: 'color 0.25s ease',
              }}
            >
              {cat}
              {active === cat && (
                <motion.span
                  layoutId="menu-underline"
                  style={{
                    position: 'absolute',
                    left: '10%',
                    right: '10%',
                    bottom: 0,
                    height: 1,
                    background: 'var(--gold)',
                  }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={{
              maxWidth: 640,
              margin: '0 auto',
              display: 'grid',
              gap: '1.4rem',
            }}
          >
            {MENU[active].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '0.6rem',
                }}
              >
                <span style={{ fontSize: '1.02rem' }}>{item.name}</span>
                <span
                  style={{
                    flex: 1,
                    borderBottom: '1px dotted rgba(242,237,225,0.35)',
                    transform: 'translateY(-4px)',
                  }}
                />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--gold)' }}>
                  {item.price.toLocaleString()}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
