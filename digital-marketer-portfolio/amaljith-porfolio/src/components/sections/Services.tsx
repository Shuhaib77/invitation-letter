'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Search, Share2, Mail, BarChart3, Grid, Zap } from 'lucide-react'

const services = [
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Dominate rankings with technical architecture and strategic content that compounds over time.',
    features: ['Keyword Research', 'Technical SEO', 'Link Building'],
    color: '#63b3ed',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description: 'Brand-building campaigns across platforms with community management and paid amplification.',
    features: ['Content Strategy', 'Paid Ads', 'Analytics'],
    color: '#a78bfa',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Automated sequences and segmented campaigns that nurture leads and drive measurable conversions.',
    features: ['Automation', 'A/B Testing', 'Segmentation'],
    color: '#63b3ed',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Tracking',
    description: 'Data infrastructure and dashboards that make every decision a confident, informed one.',
    features: ['GA4 Setup', 'Conversion Tracking', 'ROI Reports'],
    color: '#a78bfa',
  },
  {
    icon: Grid,
    title: 'Content Marketing',
    description: "Strategic content that positions your brand as the authority and pulls in qualified buyers.",
    features: ['Blog Posts', 'White Papers', 'Video'],
    color: '#63b3ed',
  },
  {
    icon: Zap,
    title: 'Conversion Optimization',
    description: 'Systematic testing of landing pages, funnels, and UX to unlock revenue already in your traffic.',
    features: ['Landing Pages', 'A/B Testing', 'Funnel Audit'],
    color: '#a78bfa',
  },
]

export function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="services"
      className="py-20 px-10"
      style={{
        background: '#080810',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-6 h-px" style={{ background: 'linear-gradient(90deg, #63b3ed, #a78bfa)' }} />
        <span
          className="text-xs font-semibold tracking-widest uppercase"
          style={{
            background: 'linear-gradient(135deg, #63b3ed, #a78bfa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          What I Offer
        </span>
      </div>
      <h2
        className="font-bold mb-3"
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '40px',
          letterSpacing: '-0.02em',
          color: '#f0f0f8',
        }}
      >
        Full-Stack Digital<br />Marketing Services
      </h2>
      <p className="text-sm font-light leading-relaxed max-w-lg mb-12" style={{ color: 'rgba(240,240,248,0.45)' }}>
        End-to-end growth systems. From search to social, every channel working in harmony.
      </p>

      {/* Grid — mosaic style with 1px border separators */}
      <div
        ref={ref}
        className="grid"
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        {services.map((svc, i) => (
          <motion.div
            key={svc.title}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group relative p-7 cursor-pointer overflow-hidden"
            style={{ background: '#080810', transition: 'background 0.25s' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#0e0e1a' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#080810' }}
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ background: 'rgba(99,179,237,0.04)' }}
            />

            {/* Icon */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
              style={{
                background: '#13131f',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <svc.icon size={18} color={svc.color} strokeWidth={1.5} />
            </div>

            <h3
              className="font-semibold mb-2 text-base"
              style={{ fontFamily: "'Syne', sans-serif", color: '#f0f0f8', letterSpacing: '-0.01em' }}
            >
              {svc.title}
            </h3>
            <p className="text-xs leading-relaxed font-light mb-4" style={{ color: 'rgba(240,240,248,0.45)' }}>
              {svc.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {svc.features.map((f) => (
                <span
                  key={f}
                  className="text-xs px-2 py-0.5 rounded transition-colors duration-200"
                  style={{
                    border: '1px solid rgba(255,255,255,0.07)',
                    color: 'rgba(240,240,248,0.45)',
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}