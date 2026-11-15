'use client'
import { AnimatedGrid } from '../ui/animated-grid'
import { Reveal } from '../ui/reveal'
import { useState } from 'react'
import { Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitStatus('idle'), 5000)
      } else {
        setSubmitStatus('error')
        setTimeout(() => setSubmitStatus('idle'), 5000)
      }
    } catch {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactItems = [
    { icon: <Mail size={18} />, label: 'Email', value: 'imadmiri12@gmail.com', href: 'mailto:imadmiri12@gmail.com', color: '#2A6BB8' },
    { icon: <Phone size={18} />, label: 'Phone', value: '+212 658 961 770', href: 'tel:+212658961770', color: '#9A6238' },
    { icon: <MapPin size={18} />, label: 'Location', value: 'Tanger, Morocco', href: null, color: '#C97B63' },
  ]

  const inputClass = 'w-full rounded-2xl border px-5 py-4 text-sm outline-none transition-all duration-300 placeholder:text-[#8F7566]'
  const fieldStyle = { background: 'rgba(255,255,255,0.55)', borderColor: 'rgba(59,36,24,0.14)', color: '#3B2418' }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-36"
      style={{
        background:
          'radial-gradient(circle at 15% 20%, rgba(110,170,240,0.165), transparent 30%), radial-gradient(circle at 85% 35%, rgba(154,98,56,0.11), transparent 34%), linear-gradient(180deg, #F2E8DA 0%, #EADFCD 45%, #F2E8DA 100%)',
        fontFamily: "var(--font-dm-sans), sans-serif",
      }}
    >
      <AnimatedGrid opacity={0.045} maskPosition="50% 45%" />

      <div
        className="glow-beam glow-beam-drift-left -left-40 top-20 h-[620px] w-[340px]"
        style={{ background: 'linear-gradient(180deg, rgba(110,170,240,0.27), rgba(154,98,56,0.07), transparent)' }}
      />
      <div
        className="glow-beam glow-beam-drift-right -right-48 bottom-10 h-[580px] w-[360px]"
        style={{ background: 'linear-gradient(180deg, rgba(154,98,56,0.16), rgba(110,170,240,0.105), transparent)' }}
      />

      <div className="absolute left-0 right-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(110,170,240,0.525), transparent)' }} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <Reveal>
          <div className="mb-16 grid items-end gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <div
                className="mb-6 inline-flex items-center gap-3 rounded-full px-4 py-2"
                style={{ background: 'rgba(110,170,240,0.12)', border: '1px solid rgba(42,107,184,0.264)', color: '#2A6BB8' }}
              >
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-black uppercase tracking-[0.32em]">Contact</span>
              </div>

              <h2
                className="font-black uppercase leading-[0.9] text-[#3B2418]"
                style={{ fontSize: 'clamp(3.7rem, 9vw, 7rem)', letterSpacing: '-0.07em', fontFamily: "var(--font-fraunces), Georgia, serif" }}
              >
                Let&apos;s
                <br />
                <span style={{ color: '#2A6BB8' }}>build.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 sm:text-lg lg:ml-auto" style={{ color: '#6E5242' }}>
              Got an idea, internship opportunity, or project? Send the message here.
              I&apos;ll reply as soon as possible.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact cards */}
          <div className="space-y-5">
            {contactItems.map(({ icon, label, value, href, color }, i) => (
              <Reveal key={label} delay={i * 90}>
                <div
                  className="shine-on-hover lift-hover group relative rounded-[1.7rem] p-6 transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.55))',
                    border: '1px solid rgba(59,36,24,0.14)',
                    boxShadow: '0 24px 70px rgba(59,36,24,0.121)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${color}75`)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(59,36,24,0.14)')}
                >
                  <div className="relative z-10 flex items-center gap-5">
                    <div
                      className="pulse-soft flex items-center justify-center rounded-2xl"
                      style={{ width: 52, height: 52, background: `${color}14`, color, border: `1px solid ${color}26`, boxShadow: `0 0 24px ${color}18`, animationDelay: `${i * 0.25}s` }}
                    >
                      {icon}
                    </div>

                    <div>
                      <p className="mb-1 text-[11px] font-black uppercase tracking-[0.26em]" style={{ color: '#A08B7C' }}>{label}</p>
                      {href ? (
                        <a href={href} className="text-sm font-bold transition-colors duration-300" style={{ color: '#6E5242' }}>{value}</a>
                      ) : (
                        <p className="text-sm font-bold" style={{ color: '#6E5242' }}>{value}</p>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={contactItems.length * 90}>
              <div
                className="lift-hover relative rounded-[1.7rem] p-6 transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.015]"
                style={{ background: 'rgba(110,170,240,0.12)', border: '1px solid rgba(42,107,184,0.264)' }}
              >
                <p className="text-xs font-black uppercase tracking-[0.28em]" style={{ color: '#2A6BB8' }}>Status</p>
                <p className="mt-2 text-sm leading-7" style={{ color: '#6E5242' }}>
                  Available for PFE internship, freelance work, and collaboration.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal variant="scale" delay={150}>
            <div className="relative">
              <div
                className="pulse-ghost absolute -inset-4 rounded-[2.3rem] blur-2xl"
                style={{ background: 'linear-gradient(135deg, rgba(110,170,240,0.27), rgba(154,98,56,0.1), transparent)' }}
              />

              <form
                onSubmit={handleSubmit}
                className="relative overflow-hidden rounded-[2rem] p-7 sm:p-10"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.55))',
                  border: '1px solid rgba(42,107,184,0.156)',
                  boxShadow: '0 35px 110px rgba(59,36,24,0.176)',
                }}
              >
                <div
                  className="pulse-soft absolute inset-0 opacity-50"
                  style={{ background: 'radial-gradient(circle at 20% 0%, rgba(110,170,240,0.165), transparent 36%)' }}
                />

                <div className="relative z-10">
                  <div className="mb-7 flex items-center gap-3">
                    <div
                      className="pulse-soft flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{ background: 'rgba(110,170,240,0.15)', color: '#2A6BB8', border: '1px solid rgba(42,107,184,0.24)' }}
                    >
                      <Send size={18} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-[#3B2418]">Send a message</h3>
                      <p className="text-sm" style={{ color: '#8F7566' }}>Simple. Direct. Fast.</p>
                    </div>
                  </div>

                  <div className="mb-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-3 block text-[11px] font-black uppercase tracking-[0.24em]" style={{ color: '#A08B7C' }}>Full Name</label>
                      <input
                        name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required
                        className={inputClass} style={fieldStyle}
                        onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(42,107,184,0.744)'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(110,170,240,0.12)' }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(59,36,24,0.14)'; e.currentTarget.style.boxShadow = 'none' }}
                      />
                    </div>

                    <div>
                      <label className="mb-3 block text-[11px] font-black uppercase tracking-[0.24em]" style={{ color: '#A08B7C' }}>Email</label>
                      <input
                        name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required
                        className={inputClass} style={fieldStyle}
                        onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(42,107,184,0.744)'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(110,170,240,0.12)' }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(59,36,24,0.14)'; e.currentTarget.style.boxShadow = 'none' }}
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="mb-3 block text-[11px] font-black uppercase tracking-[0.24em]" style={{ color: '#A08B7C' }}>Subject</label>
                    <input
                      name="subject" value={formData.subject} onChange={handleChange} placeholder="Project discussion" required
                      className={inputClass} style={fieldStyle}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(42,107,184,0.744)'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(110,170,240,0.12)' }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(59,36,24,0.14)'; e.currentTarget.style.boxShadow = 'none' }}
                    />
                  </div>

                  <div className="mb-7">
                    <label className="mb-3 block text-[11px] font-black uppercase tracking-[0.24em]" style={{ color: '#A08B7C' }}>Message</label>
                    <textarea
                      name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." required rows={6}
                      className={inputClass} style={{ ...fieldStyle, resize: 'none' }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(42,107,184,0.744)'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(110,170,240,0.12)' }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(59,36,24,0.14)'; e.currentTarget.style.boxShadow = 'none' }}
                    />
                  </div>

                  {submitStatus === 'success' && (
                    <div className="animate-fade-in mb-6 rounded-2xl p-4 text-sm" style={{ background: 'rgba(80,160,100,0.1)', border: '1px solid rgba(80,160,100,0.3)', color: '#6db88a' }}>
                      ✓ Message sent successfully. I&apos;ll get back to you soon.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="animate-fade-in mb-6 rounded-2xl p-4 text-sm" style={{ background: 'rgba(180,70,70,0.1)', border: '1px solid rgba(180,70,70,0.3)', color: '#c47878' }}>
                      ✗ Failed to send. Please try again or email directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="shine-on-hover relative flex w-full items-center justify-center gap-3 rounded-full py-4 text-sm font-black uppercase tracking-[0.18em] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.015] active:scale-95 disabled:hover:translate-y-0 disabled:hover:scale-100"
                    style={{
                      background: isSubmitting ? 'rgba(110,170,240,0.75)' : '#8EC5FF',
                      color: '#F2E8DA',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      boxShadow: isSubmitting ? 'none' : '0 18px 55px rgba(110,170,240,0.375)',
                    }}
                  >
                    <Send size={16} className="relative z-10" />
                    <span className="relative z-10">{isSubmitting ? 'Sending…' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(110,170,240,0.225), transparent)' }} />
    </section>
  )
}
