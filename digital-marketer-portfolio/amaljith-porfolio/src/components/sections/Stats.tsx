'use client'

// ─────────────────────────────────────────────
// Stats Band
// ─────────────────────────────────────────────
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const statsData = [
  { value: '312%', label: 'Organic Growth' },
  { value: '8.5%', label: 'Avg Engagement' },
  { value: '425%', label: 'Average ROI' },
  { value: '98%', label: 'Client Success' },
]

export function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section
      ref={ref}
      style={{
        background: '#0e0e1a',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {statsData.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          style={{
            padding: '36px 0',
            textAlign: 'center',
            borderRight: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none',
          }}
        >
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '40px',
              fontWeight: 800,
              lineHeight: 1,
              marginBottom: '8px',
              background: 'linear-gradient(135deg, #63b3ed, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {s.value}
          </div>
          <div
            style={{
              fontSize: '12px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'rgba(240,240,248,0.45)',
            }}
          >
            {s.label}
          </div>
        </motion.div>
      ))}
    </section>
  )
}