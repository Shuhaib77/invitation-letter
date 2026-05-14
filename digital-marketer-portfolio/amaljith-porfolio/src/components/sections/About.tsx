'use client'

// ─────────────────────────────────────────────
// About
// ─────────────────────────────────────────────
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skills = [
  { name: 'SEO Strategy', level: 95 },
  { name: 'Social Media Marketing', level: 92 },
  { name: 'Email Marketing', level: 90 },
  { name: 'Data Analytics', level: 85 },
  { name: 'PPC Advertising', level: 87 },
]

const miniStats = [
  { num: '8+', label: 'Years Experience' },
  { num: '10K+', label: 'Hours Saved' },
  { num: '15', label: 'Certifications' },
  { num: '∞', label: 'Coffee Per Year' },
]

export function About() {
  const skillsRef = useRef(null)
  const skillsInView = useInView(skillsRef, { once: true, amount: 0.3 })

  return (
    <section
      id="about"
      className="py-20 px-10"
      style={{ background: '#080810', borderTop: '1px solid rgba(255,255,255,0.07)', fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1552581234-26160f608093?w=500&h=600&fit=crop"
            alt="Digital Marketer"
            className="w-full rounded-lg"
            style={{
              height: '400px',
              objectFit: 'cover',
              filter: 'saturate(0.75)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-5 right-[-20px] p-4 rounded-lg"
            style={{ background: '#13131f', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: '30px',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #63b3ed, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1,
              }}
            >
              97%
            </div>
            <div className="text-xs mt-1" style={{ color: 'rgba(240,240,248,0.45)' }}>Client Retention</div>
          </motion.div>
        </motion.div>

        {/* Content side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px" style={{ background: 'linear-gradient(90deg, #63b3ed, #a78bfa)' }} />
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ background: 'linear-gradient(135deg, #63b3ed, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              About Me
            </span>
          </div>
          <h2
            className="font-bold mb-3"
            style={{ fontFamily: "'Syne', sans-serif", fontSize: '32px', letterSpacing: '-0.02em', color: '#f0f0f8' }}
          >
            Turning Data<br />Into Growth
          </h2>
          <p className="text-sm font-light leading-relaxed mb-6" style={{ color: 'rgba(240,240,248,0.45)' }}>
            Results-driven digital marketer with 8+ years building growth systems for brands that want to dominate their category.
          </p>

          {/* Mini stats */}
          <div className="grid grid-cols-2 gap-3 mb-7">
            {miniStats.map(s => (
              <div
                key={s.label}
                className="p-4 rounded-lg"
                style={{ background: '#13131f', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div
                  style={{ fontFamily: "'Syne', sans-serif", fontSize: '22px', fontWeight: 700, color: '#f0f0f8' }}
                >
                  {s.num}
                </div>
                <div className="text-xs mt-1 tracking-wider" style={{ color: 'rgba(240,240,248,0.45)' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div ref={skillsRef} className="mb-8">
            {skills.map(s => (
              <div key={s.name} className="mb-3">
                <div className="flex justify-between text-xs mb-1.5" style={{ color: 'rgba(240,240,248,0.45)' }}>
                  <span>{s.name}</span>
                  <span>{s.level}%</span>
                </div>
                <div className="h-0.5 rounded" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={skillsInView ? { width: `${s.level}%` } : {}}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                    className="h-full rounded"
                    style={{ background: 'linear-gradient(90deg, #63b3ed, #a78bfa)' }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              className="px-7 py-3 text-sm font-medium text-white rounded"
              style={{ background: 'linear-gradient(135deg, #63b3ed, #a78bfa)', border: 'none', cursor: 'pointer', fontFamily: "'Outfit', sans-serif" }}
            >
              Download Resume
            </button>
            <button
              className="px-7 py-3 text-sm font-normal rounded"
              style={{ background: 'transparent', border: '1px solid rgba(99,179,237,0.4)', color: '#63b3ed', cursor: 'pointer', fontFamily: "'Outfit', sans-serif" }}
            >
              View Certifications
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


