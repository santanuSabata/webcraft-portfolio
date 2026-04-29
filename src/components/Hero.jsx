import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useSmoothScroll } from '../hooks'

// ── Typewriter hook ────────────────────────────────────────────────────────
function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText] = useState('')
  const [wi, setWi] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wi % words.length]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause)
        }
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length - 1 === 0) {
          setDeleting(false)
          setWi(w => w + 1)
        }
      }
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, wi, words, speed, pause])

  return text
}

// ── Arrow icon ─────────────────────────────────────────────────────────────
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)
const ExternalLink = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

export default function Hero() {
  const scroll = useSmoothScroll()
  const typed = useTypewriter([
    'WordPress Expert',
    'Web Developer',
    'React Developer',
    'UI/UX Enthusiast',
  ])

  return (
    <section
      id="home"
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Gradient overlay at bottom */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(180deg,rgba(4,4,14,.3) 0%,rgba(4,4,14,.05) 40%,rgba(4,4,14,.85) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        maxWidth: '1000px',
        padding: '0 1.5rem',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        {/* Pill badge */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: .6, duration: .9, ease: [0.34, 1.56, 0.64, 1] }}
          className="animate-float"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '.9rem',
            padding: '.55rem 1.8rem', borderRadius: '50px',
            marginBottom: '2.4rem',
            background: 'rgba(0,212,200,.07)',
            border: '1px solid rgba(0,212,200,.28)',
            fontSize: '.78rem', letterSpacing: '4px',
            textTransform: 'uppercase', color: 'var(--c2)',
            boxShadow: '0 0 40px rgba(0,212,200,.1),inset 0 0 28px rgba(0,212,200,.04)',
          }}
        >
          <span className="animate-blink" style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'var(--c2)',
            boxShadow: '0 0 10px var(--c2),0 0 20px var(--c2)',
            display: 'inline-block',
          }} />
          Available for Work
        </motion.div>

        {/* Headline */}
        <motion.h1
          style={{
            fontFamily: "'Montserrat',sans-serif",
            fontSize: 'clamp(3rem,12vw,70px)',
            lineHeight: 1.1,
            letterSpacing: '3px',
            marginBottom: '.7rem',
            fontWeight: 900,
          }}
        >
          <motion.span
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: .9, duration: 1, ease: 'easeOut' }}
            style={{ display: 'block', color: 'rgba(238,238,255,.9)' }}
          >
            Santanu Kumar Sabata
          </motion.span>
          <motion.span
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.0, duration: 1, ease: 'easeOut' }}
            className="gradient-text"
            style={{ display: 'block', filter: 'drop-shadow(0 0 50px rgba(0,212,200,.5))' }}
          >
            {typed}<span style={{ opacity: .8, animation: 'blink 1s step-end infinite' }}>|</span>
          </motion.span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4, duration: .9, ease: 'easeOut' }}
          style={{
            fontSize: 'clamp(1rem,2.5vw,1.3rem)',
            color: 'var(--c2)',
            maxWidth: '650px',
            marginBottom: '2.4rem',
            lineHeight: 2,
            opacity: .85,
          }}
        >
          Passionate about building clean, fast, and user-focused web experiences that make ideas real.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.6, duration: .8, ease: 'easeOut' }}
          style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <CTAButton
            onClick={() => scroll('#projects')}
            primary
            icon={<ArrowRight />}
          >
            View My Work
          </CTAButton>
          <CTAButton
            href="https://wa.link/yfqz11"
            icon={<ExternalLink />}
          >
            Let's Connect
          </CTAButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="animate-float"
        style={{
          position: 'absolute', bottom: '2rem',
          left: 0, right: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '.4rem', zIndex: 2,
        }}
      >
        <span style={{ fontSize: '.65rem', letterSpacing: '3.5px', color: 'var(--c2)', opacity: .6, textTransform: 'uppercase' }}>
          Scroll
        </span>
        <div style={{
          width: '28px', height: '45px',
          border: '1.5px solid rgba(0,212,200,.35)',
          borderRadius: '20px',
          display: 'flex', alignItems: 'flex-start',
          justifyContent: 'center', padding: '.4rem',
        }}>
          <div className="animate-arrowScroll" style={{
            width: '4px', height: '8px', borderRadius: '4px',
            background: 'var(--c2)', boxShadow: '0 0 8px var(--c2)',
          }} />
        </div>
      </motion.div>
    </section>
  )
}

// ── Reusable CTA button ────────────────────────────────────────────────────
function CTAButton({ children, onClick, href, primary, icon }) {
  const style = primary ? {
    background: 'var(--g1)',
    color: '#fff',
    boxShadow: '0 6px 40px rgba(123,79,212,.55),0 0 80px rgba(0,212,200,.15)',
    border: 'none',
  } : {
    background: 'rgba(0,212,200,.06)',
    color: 'var(--c2)',
    border: '1.5px solid rgba(0,212,200,.4)',
    boxShadow: '0 0 25px rgba(0,212,200,.08)',
  }

  const base = {
    display: 'inline-flex', alignItems: 'center', gap: '.7rem',
    padding: '1.05rem 3rem', borderRadius: '8px',
    textTransform: 'uppercase', fontWeight: 700,
    fontFamily: "'Montserrat',sans-serif", fontSize: '1rem',
    letterSpacing: '2px', textDecoration: 'none',
    cursor: 'none',
    transition: 'transform .3s,box-shadow .3s',
    position: 'relative', overflow: 'hidden',
    ...style,
  }

  const props = {
    className: 'btn-shine-effect',
    style: base,
    'data-hover': true,
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-5px) scale(1.03)'
      e.currentTarget.style.boxShadow = primary
        ? '0 14px 60px rgba(123,79,212,.55),0 0 100px rgba(0,212,200,.25)'
        : '0 0 50px rgba(0,212,200,.25)'
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = ''
      e.currentTarget.style.boxShadow = style.boxShadow
    },
  }

  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children} {icon}</a>
  return <button onClick={onClick} {...props}>{children} {icon}</button>
}
