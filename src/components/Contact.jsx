import { useState } from 'react'
import { motion } from 'framer-motion'

// ── Contact info card ──────────────────────────────────────────────────────
function ContactCard({ icon, label, value, href }) {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      data-hover
      style={{
        background: 'rgba(255,255,255,.05)',
        border: '1px solid rgba(0,212,200,.15)',
        borderRadius: '16px',
        padding: '1.6rem 2rem',
        textAlign: 'center',
        backdropFilter: 'blur(10px)',
        transition: 'border-color .3s,box-shadow .3s',
        minWidth: '200px', flex: '1',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(0,212,200,.35)'
        e.currentTarget.style.boxShadow = '0 0 40px rgba(0,212,200,.1)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(0,212,200,.15)'
        e.currentTarget.style.boxShadow = ''
      }}
    >
      <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>{icon}</div>
      <div style={{
        fontSize: '.72rem', letterSpacing: '3px', textTransform: 'uppercase',
        color: 'var(--c2)', fontFamily: "'Montserrat',sans-serif", fontWeight: 700,
        marginBottom: '.4rem',
      }}>
        {label}
      </div>
      <a
        href={href}
        data-hover
        style={{ color: 'rgba(238,238,255,.75)', textDecoration: 'none', fontSize: '.95rem', transition: 'color .2s' }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--c2)'}
        onMouseLeave={e => e.currentTarget.style.color = 'rgba(238,238,255,.75)'}
      >
        {value}
      </a>
    </motion.div>
  )
}

// ── Animated ring ──────────────────────────────────────────────────────────
function Ring({ size, delay, color }) {
  return (
    <div style={{
      position: 'absolute',
      top: '50%', left: '50%',
      width: size, height: size,
      borderRadius: '50%',
      border: `1px solid ${color}`,
      animation: `ringPulse 6s ease-in-out ${delay}s infinite`,
      pointerEvents: 'none',
    }} />
  )
}

// ── Contact form ───────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const inputStyle = {
    width: '100%', padding: '.85rem 1.2rem',
    background: 'rgba(255,255,255,.05)',
    border: '1px solid rgba(0,212,200,.2)',
    borderRadius: '10px', color: 'var(--txt)',
    fontFamily: "'Inter',sans-serif", fontSize: '1rem',
    outline: 'none', transition: 'border-color .3s,box-shadow .3s',
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Opens WhatsApp with the form data pre-filled
    const msg = encodeURIComponent(
      `Hi Santanu Sabata!\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )
    window.open(`https://wa.me/919898815579?text=${msg}`, '_blank')
    setStatus('Redirecting to WhatsApp…')
    setTimeout(() => setStatus(''), 3000)
  }

  const handleFocus = e => {
    e.target.style.borderColor = 'var(--c2)'
    e.target.style.boxShadow = '0 0 20px rgba(0,212,200,.15)'
  }
  const handleBlur = e => {
    e.target.style.borderColor = 'rgba(0,212,200,.2)'
    e.target.style.boxShadow = ''
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '560px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <input
          type="text" placeholder="Your Name" required
          value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
          style={inputStyle} onFocus={handleFocus} onBlur={handleBlur}
        />
        <input
          type="email" placeholder="Your Email" required
          value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
          style={inputStyle} onFocus={handleFocus} onBlur={handleBlur}
        />
      </div>
      <textarea
        placeholder="Your Message" rows={5} required
        value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
        style={{ ...inputStyle, resize: 'vertical' }}
        onFocus={handleFocus} onBlur={handleBlur}
      />
      <button
        type="submit"
        data-hover
        className="btn-shine-effect"
        style={{
          padding: '1rem 2.5rem', borderRadius: '8px',
          background: 'linear-gradient(135deg,#7B4FD4,#00D4C8)',
          border: 'none', color: '#fff', cursor: 'none',
          fontFamily: "'Montserrat',sans-serif", fontSize: '1rem',
          fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px',
          boxShadow: '0 6px 40px rgba(123,79,212,.55)',
          transition: 'transform .3s,box-shadow .3s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 50px rgba(123,79,212,.65)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 6px 40px rgba(123,79,212,.55)' }}
      >
        Send via WhatsApp →
      </button>
      {status && <p style={{ color: 'var(--c2)', textAlign: 'center', fontSize: '.9rem' }}>{status}</p>}
    </form>
  )
}

// ── Contact section ────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        position: 'relative', overflow: 'hidden',
        padding: 'clamp(5rem,10vw,9rem) clamp(1.2rem,5vw,5rem)',
        background: 'radial-gradient(ellipse at center,rgba(123,79,212,.12) 0%,rgba(0,212,200,.06) 40%,transparent 70%), var(--bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Decorative rings */}
      <Ring size="600px" delay={0}   color="rgba(123,79,212,.18)" />
      <Ring size="800px" delay={1.5} color="rgba(0,212,200,.12)"  />
      <Ring size="1000px" delay={3}  color="rgba(168,240,96,.07)" />

      {/* Blobs */}
      {[
        { className: 'blob-animate-1', color: 'rgba(123,79,212,.3)', top: '-150px', left: '-150px', size: '500px' },
        { className: 'blob-animate-2', color: 'rgba(0,212,200,.25)', bottom: '-150px', right: '-150px', size: '450px' },
        { className: 'blob-animate-3', color: 'rgba(168,240,96,.2)', top: '40%', left: '60%', size: '350px' },
      ].map((b, i) => (
        <div key={i} className={b.className} style={{
          position: 'absolute',
          width: b.size, height: b.size, borderRadius: '50%',
          background: `radial-gradient(circle,${b.color},transparent 70%)`,
          filter: 'blur(60px)', pointerEvents: 'none',
          top: b.top, left: b.left, right: b.right, bottom: b.bottom,
        }} />
      ))}

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%', maxWidth: '1100px' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '.6rem',
            fontSize: '.72rem', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--c2)', marginBottom: '1rem',
          }}
        >
          <span className="animate-blink" style={{
            width: '5px', height: '5px', borderRadius: '50%',
            background: 'var(--c2)', boxShadow: '0 0 10px var(--c2)', display: 'inline-block',
          }} />
          Let's Work Together
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: .15 }}
          style={{
            fontFamily: "'Montserrat',sans-serif",
            fontSize: 'clamp(2.5rem,6vw,70px)',
            fontWeight: 900, lineHeight: 1.15, marginBottom: '1.2rem',
          }}
        >
          Ready to Build<br />
          <span className="gradient-text">Something Amazing?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: .25 }}
          style={{ color: 'rgba(238,238,255,.6)', fontSize: '1.05rem', lineHeight: 1.9, marginBottom: '3rem' }}
        >
          I'm always excited to take on new challenges. Whether you have a clear vision or just an idea,
          let's bring it to life together.
        </motion.p>

        {/* Contact cards row */}
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '4rem' }}>
          <ContactCard icon="📧" label="Email"     value="santanuwp@gmail.com"  href="mailto:abmoiz155@gmail.com" />
          <ContactCard icon="📱" label="Phone"     value="+91 98988 15579"       href="tel:+919898815579" />
          <ContactCard icon="💬" label="WhatsApp"  value="+91 98988 15579"       href="https://wa.link/yfqz11" />
        </div>

        {/* Contact form */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <ContactForm />
        </div>

        {/* Big CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: .4 }}
          style={{ marginTop: '3rem' }}
        >
          <a
            href="https://wa.link/yfqz11"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="btn-shine-effect"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '.8rem',
              padding: '1.2rem 3.5rem', borderRadius: '8px',
              background: 'linear-gradient(135deg,#7B4FD4,#00D4C8)',
              color: '#fff', textDecoration: 'none', cursor: 'none',
              fontFamily: "'Montserrat',sans-serif", fontSize: '1rem',
              fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px',
              boxShadow: '0 8px 50px rgba(123,79,212,.55)',
              transition: 'transform .3s,box-shadow .3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px) scale(1.03)'; e.currentTarget.style.boxShadow = '0 14px 70px rgba(123,79,212,.65)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 50px rgba(123,79,212,.55)' }}
          >
            💬 Connect With Me
          </a>
        </motion.div>
      </div>
    </section>
  )
}
