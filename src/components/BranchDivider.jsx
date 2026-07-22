import { useEffect, useRef, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'

/**
 * The page's signature element: a single hand-drawn olive branch that
 * draws itself in with a pen-line animation the first time it scrolls
 * into view. Reused as a divider between sections instead of a plain rule.
 */
export default function BranchDivider({ flip = false }) {
  const ref = useRef(null)
  const controls = useAnimation()
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen) {
          controls.start('drawn')
          setSeen(true)
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [controls, seen])

  const line = {
    hidden: { pathLength: 0, opacity: 0 },
    drawn: { pathLength: 1, opacity: 1, transition: { duration: 1.8, ease: 'easeInOut' } },
  }
  const leaf = (delay) => ({
    hidden: { pathLength: 0, opacity: 0, scale: 0.6 },
    drawn: {
      pathLength: 1,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, delay, ease: 'easeOut' },
    },
  })

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        justifyContent: 'center',
        margin: '0 auto',
        transform: flip ? 'scaleX(-1)' : 'none',
      }}
      aria-hidden="true"
    >
      <svg width="220" height="46" viewBox="0 0 220 46" fill="none">
        <motion.path
          d="M6 23 C 60 5, 160 5, 214 23"
          stroke="var(--olive)"
          strokeWidth="1.5"
          strokeLinecap="round"
          variants={line}
          initial="hidden"
          animate={controls}
        />
        {[28, 60, 92, 124, 156, 188].map((x, i) => (
          <motion.path
            key={x}
            d={`M${x} ${16 - (i % 2) * 8} C ${x + 6} ${8 - (i % 2) * 8}, ${x + 14} ${8 - (i % 2) * 8}, ${x + 16} ${16 - (i % 2) * 8} C ${x + 14} ${20 - (i % 2) * 8}, ${x + 6} ${20 - (i % 2) * 8}, ${x} ${16 - (i % 2) * 8} Z`}
            stroke="var(--sage)"
            strokeWidth="1.2"
            fill="var(--sage)"
            fillOpacity="0.25"
            variants={leaf(0.4 + i * 0.08)}
            initial="hidden"
            animate={controls}
          />
        ))}
        <motion.circle
          cx="110"
          cy="21"
          r="2.4"
          fill="var(--wine)"
          variants={leaf(1)}
          initial="hidden"
          animate={controls}
        />
      </svg>
    </div>
  )
}
