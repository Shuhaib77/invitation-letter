'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

const projects = [
  { id: 1, cat: 'seo', client: 'Fashion Brand', title: 'E-commerce SEO Transformation', result: '250% organic traffic increase', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop', tags: ['SEO', 'Content', 'Technical'] },
  { id: 2, cat: 'social', client: 'Tech Startup', title: 'Viral Social Campaign', result: '5M+ impressions, 200K engagements', image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=300&fit=crop', tags: ['Social', 'Influencer'] },
  { id: 3, cat: 'email', client: 'SaaS Company', title: 'Email Automation Funnel', result: '45% open rate, 12% conversion', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=300&fit=crop', tags: ['Email', 'Automation'] },
  { id: 4, cat: 'ppc', client: 'Real Estate Agency', title: 'PPC Campaign Overhaul', result: 'ROAS increased by 300%', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=300&fit=crop', tags: ['Google Ads', 'Analytics'] },
  { id: 5, cat: 'seo', client: 'B2B Software', title: 'Content Marketing Engine', result: '150K monthly readers', image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=300&fit=crop', tags: ['Blog', 'Thought Leadership'] },
  { id: 6, cat: 'social', client: 'Lifestyle Brand', title: 'Brand Social Takeover', result: '80K new followers in 30 days', image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=300&fit=crop', tags: ['Instagram', 'TikTok'] },
]

const cats = [
  { id: 'all', label: 'All Projects' },
  { id: 'seo', label: 'SEO' },
  { id: 'social', label: 'Social' },
  { id: 'email', label: 'Email' },
  { id: 'ppc', label: 'PPC' },
]

export function Portfolio() {
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? projects : projects.filter(p => p.cat === active)

  return (
    <section
      id="portfolio"
      className="py-20 px-10"
      style={{ background: '#080810', borderTop: '1px solid rgba(255,255,255,0.07)', fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-6 h-px" style={{ background: 'linear-gradient(90deg, #63b3ed, #a78bfa)' }} />
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ background: 'linear-gradient(135deg, #63b3ed, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Recent Work</span>
      </div>
      <h2 className="font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif", fontSize: '40px', letterSpacing: '-0.02em', color: '#f0f0f8' }}>
        Case Studies &<br />Campaign Results
      </h2>
      <p className="text-sm font-light leading-relaxed max-w-lg mb-10" style={{ color: 'rgba(240,240,248,0.45)' }}>
        Real results for real businesses. Measurable, repeatable growth.
      </p>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap mb-8">
        {cats.map(c => (
          <button
            key={c.id}
            onClick={() => setActive(c.id)}
            className="px-5 py-2 text-xs font-medium rounded-full tracking-wider uppercase transition-all"
            style={{
              background: 'transparent',
              border: active === c.id ? '1px solid #63b3ed' : '1px solid rgba(255,255,255,0.07)',
              color: active === c.id ? '#63b3ed' : 'rgba(240,240,248,0.45)',
              backgroundColor: active === c.id ? 'rgba(99,179,237,0.08)' : 'transparent',
              cursor: 'pointer',
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="wait">
          {filtered.map(p => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="group rounded-lg overflow-hidden cursor-pointer"
              style={{
                background: '#13131f',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'border-color 0.25s, transform 0.25s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,179,237,0.35)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
              }}
            >
              <div className="overflow-hidden h-40">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  style={{ filter: 'saturate(0.7)', transition: 'filter 0.3s, transform 0.5s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = 'saturate(1)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = 'saturate(0.7)' }}
                />
              </div>
              <div className="p-4">
                <div className="text-xs tracking-widest uppercase mb-1" style={{ color: '#63b3ed' }}>{p.client}</div>
                <div className="font-semibold text-sm mb-2" style={{ fontFamily: "'Syne', sans-serif", color: '#f0f0f8' }}>{p.title}</div>
                <div className="flex items-center gap-1.5 text-xs mb-3" style={{ color: '#34d399' }}>
                  <TrendingUp size={12} /> {p.result}
                </div>
                <div className="flex gap-1 flex-wrap">
                  {p.tags.map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(240,240,248,0.45)' }}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}