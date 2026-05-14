import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
 
type FormData = { name: string; email: string; company: string; message: string }
 
const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@nexusmkt.com', href: 'mailto:hello@nexusmkt.com' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA', href: '#' },
]
 
const inputStyle = {
  width: '100%',
  background: '#0e0e1a',
  border: '1px solid rgba(255,255,255,0.07)',
  color: '#f0f0f8',
  padding: '12px 16px',
  fontSize: '14px',
  borderRadius: '4px',
  fontFamily: "'Outfit', sans-serif",
  outline: 'none',
}
 
export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register, handleSubmit, reset } = useForm<FormData>()
 
  const onSubmit = async () => {
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 1500))
    toast.success("Message sent! I'll get back to you soon.")
    reset()
    setIsSubmitting(false)
  }
 
  return (
    <section
      id="contact"
      className="py-20 px-10"
      style={{ background: '#080810', borderTop: '1px solid rgba(255,255,255,0.07)', fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-6 h-px" style={{ background: 'linear-gradient(90deg, #63b3ed, #a78bfa)' }} />
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ background: 'linear-gradient(135deg, #63b3ed, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Get In Touch</span>
      </div>
      <h2 className="font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif", fontSize: '40px', letterSpacing: '-0.02em', color: '#f0f0f8' }}>
        Let's Work<br />Together
      </h2>
      <p className="text-sm font-light leading-relaxed max-w-lg mb-12" style={{ color: 'rgba(240,240,248,0.45)' }}>
        Ready to scale? Let's build your next growth system.
      </p>
 
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-xl"
          style={{ background: '#13131f', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            {[
              { name: 'name', label: 'Full Name', placeholder: 'Your name', type: 'text' },
              { name: 'email', label: 'Email Address', placeholder: 'hello@example.com', type: 'email' },
              { name: 'company', label: 'Company', placeholder: 'Your company', type: 'text' },
            ].map(f => (
              <div key={f.name} className="mb-5">
                <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(240,240,248,0.45)' }}>
                  {f.label}
                </label>
                <input {...register(f.name as keyof FormData)} type={f.type} placeholder={f.placeholder} style={inputStyle} />
              </div>
            ))}
            <div className="mb-6">
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(240,240,248,0.45)' }}>Message</label>
              <textarea {...register('message')} rows={4} placeholder="Tell me about your project..." style={{ ...inputStyle, resize: 'none' }} />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 text-sm font-medium text-white rounded flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #63b3ed, #a78bfa)', border: 'none', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", opacity: isSubmitting ? 0.7 : 1 }}
            >
              {isSubmitting ? 'Sending...' : <><Send size={14} /> Send Message</>}
            </button>
          </form>
        </motion.div>
 
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-5"
        >
          <div className="p-6 rounded-xl" style={{ background: '#13131f', border: '1px solid rgba(255,255,255,0.07)' }}>
            <h3 className="font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif", fontSize: '22px', color: '#f0f0f8' }}>
              Let's Create Something Remarkable
            </h3>
            <p className="text-sm font-light leading-relaxed mb-5" style={{ color: 'rgba(240,240,248,0.45)' }}>
              Whether you have a project ready to launch or just want to explore possibilities — I'm here to help you grow.
            </p>
            {contactInfo.map(info => (
              <a
                key={info.label}
                href={info.href}
                className="flex items-center gap-3 py-3"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)', textDecoration: 'none' }}
              >
                <div
                  className="flex items-center justify-center rounded-md flex-shrink-0"
                  style={{ width: 34, height: 34, background: '#0e0e1a', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <info.icon size={14} color="#63b3ed" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs tracking-wider" style={{ color: 'rgba(240,240,248,0.45)' }}>{info.label}</div>
                  <div className="text-sm" style={{ color: '#f0f0f8' }}>{info.value}</div>
                </div>
              </a>
            ))}
          </div>
 
          <div className="p-6 rounded-xl" style={{ background: '#0e0e1a', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'rgba(240,240,248,0.45)' }}>Business Hours</div>
            {[
              { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM PST' },
              { day: 'Saturday', time: '10:00 AM – 2:00 PM PST' },
              { day: 'Sunday', time: 'Closed' },
            ].map(h => (
              <div key={h.day} className="flex justify-between text-sm py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <span style={{ color: 'rgba(240,240,248,0.45)' }}>{h.day}</span>
                <span style={{ color: '#f0f0f8' }}>{h.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
 