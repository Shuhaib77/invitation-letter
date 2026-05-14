'use client'

import { motion } from 'framer-motion'

const barHeights = [40, 55, 45, 70, 60, 80, 95, 100]

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#080810', fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glowing orbs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [1, 0.7, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-[-100px] left-[-50px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'rgba(99,179,237,0.12)', filter: 'blur(80px)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [1, 0.7, 1] }}
        transition={{ duration: 6, delay: 3, repeat: Infinity }}
        className="absolute bottom-[-80px] right-[100px] w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'rgba(167,139,250,0.10)', filter: 'blur(80px)' }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-10 flex items-center gap-16">
        {/* Left: Content */}
        <div className="flex-1 max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full"
            style={{ border: '1px solid rgba(99,179,237,0.3)', background: 'rgba(99,179,237,0.08)' }}
          >
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#63b3ed' }}
            />
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#63b3ed' }}>
              Top 1% Digital Strategist
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-black leading-none tracking-tight mb-5"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(48px, 6vw, 72px)',
              letterSpacing: '-0.03em',
              color: '#f0f0f8',
            }}
          >
            Turn Traffic Into{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #63b3ed, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Revenue
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base leading-relaxed mb-10 font-light max-w-xl"
            style={{ color: 'rgba(240,240,248,0.5)' }}
          >
            Data-driven growth systems that compound. SEO architecture, paid acquisition,
            and conversion engineering for brands that demand real results.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex gap-4 mb-14"
          >
            <button
              className="flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white rounded"
              style={{ background: 'linear-gradient(135deg, #63b3ed, #a78bfa)', border: 'none', cursor: 'pointer' }}
            >
              View Portfolio
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="2">
                <line x1="2" y1="7" x2="12" y2="7" /><polyline points="8,3 12,7 8,11" />
              </svg>
            </button>
            <button
              className="px-7 py-3.5 text-sm font-normal rounded transition-colors"
              style={{
                background: 'transparent',
                border: '1px solid rgba(99,179,237,0.4)',
                color: '#63b3ed',
                cursor: 'pointer',
              }}
            >
              Book a Call
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex gap-10 pt-9"
            style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
          >
            {[
              { num: '150+', label: 'Clients Served' },
              { num: '$50M', label: 'Revenue Driven' },
              { num: '97%', label: 'Retention Rate' },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="font-bold leading-none mb-1"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: '32px',
                    background: 'linear-gradient(135deg, #63b3ed, #a78bfa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {s.num}
                </div>
                <div className="text-xs tracking-wider" style={{ color: 'rgba(240,240,248,0.45)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Floating data cards */}
        <div className="hidden lg:flex flex-col gap-3 w-72 flex-shrink-0">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="p-5 rounded-xl"
            style={{ background: '#13131f', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(240,240,248,0.45)' }}>
                Organic Traffic
              </span>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded"
                style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}
              >
                +312%
              </span>
            </div>
            <div
              className="font-bold mb-1"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: '28px', color: '#f0f0f8' }}
            >
              284K
            </div>
            <div className="text-xs mb-4" style={{ color: 'rgba(240,240,248,0.45)' }}>Monthly visits this quarter</div>
            <div className="flex items-end gap-1 h-9">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background: 'linear-gradient(to top, #63b3ed, #a78bfa)',
                    borderRadius: '2px 2px 0 0',
                  }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, delay: 2.5, repeat: Infinity }}
            className="p-5 rounded-xl"
            style={{ background: '#13131f', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(240,240,248,0.45)' }}>
                Campaign ROI
              </span>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded"
                style={{ background: 'rgba(99,179,237,0.15)', color: '#63b3ed' }}
              >
                Live
              </span>
            </div>
            <div
              className="font-bold mb-1"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: '28px', color: '#f0f0f8' }}
            >
              4.2×
            </div>
            <div className="text-xs" style={{ color: 'rgba(240,240,248,0.45)' }}>Average return on ad spend</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}