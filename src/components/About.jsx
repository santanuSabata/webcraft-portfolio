import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills } from '../data'

// ── Reusable fade-in variant ───────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { y: 60, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: .9, ease: 'easeOut', delay },
})

const fadeLeft = (delay = 0) => ({
  initial: { x: -80, opacity: 0 },
  whileInView: { x: 0, opacity: 1 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 1, ease: 'easeOut', delay },
})

// ── Float card (stat display) ──────────────────────────────────────────────
function FloatCard({ num, label, style }) {
  return (
    <div className="animate-float" style={{
      position: 'absolute', zIndex: 3,
      background: 'rgba(4,4,18,.92)',
      border: '1px solid rgba(0,212,200,.3)',
      backdropFilter: 'blur(20px)',
      borderRadius: '18px',
      padding: '1.1rem 1.5rem',
      boxShadow: '0 12px 40px rgba(0,0,0,.5),0 0 30px rgba(0,212,200,.1)',
      textAlign: 'center',
      ...style,
    }}>
      <div style={{
        fontFamily: "'Montserrat',sans-serif",
        fontSize: '2.2rem', fontWeight: 800,
        background: 'var(--g1)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        filter: 'drop-shadow(0 0 12px rgba(0,212,200,.6))',
        lineHeight: 1,
      }}>
        {num}
      </div>
      <div style={{ fontSize: '.7rem', letterSpacing: '2px', opacity: .5, marginTop: '.1rem', textTransform: 'uppercase' }}>
        {label}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section
      id="about"
      className="grid-bg"
      style={{
        minHeight: '100vh',
        padding: 'clamp(5rem,10vw,9rem) clamp(1.2rem,5vw,5rem)',
        background: 'linear-gradient(180deg,var(--bg) 0%,var(--bg2) 100%)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Top gradient line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'var(--g3)', boxShadow: '0 0 24px rgba(123,79,212,.5)',
      }} />

      <div style={{
        maxWidth: '1300px', margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
        gap: 'clamp(3rem,7vw,7rem)',
        alignItems: 'center',
        position: 'relative', zIndex: 1,
      }}>

        {/* ── Left: Text ── */}
        <div>
          <motion.div {...fadeUp(0)} style={{
            display: 'inline-flex', alignItems: 'center', gap: '.7rem',
            fontSize: '.75rem', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--c2)', marginBottom: '1.2rem',
          }}>
            <span style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg,transparent,var(--c2))' }} />
            About Me
            <span style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg,var(--c2),transparent)' }} />
          </motion.div>

          <motion.h2 {...fadeLeft(.1)} style={{
            fontFamily: "'Montserrat',sans-serif",
            fontSize: 'clamp(2.5rem,5vw,60px)',
            letterSpacing: '3px', lineHeight: .95,
            marginBottom: '2rem', fontWeight: 900, textTransform: 'uppercase',
          }}>
            Crafting<br />
            <span className="gradient-text">Digital</span><br />
            Experiences
          </motion.h2>

          <motion.p {...fadeLeft(.2)} style={{ fontSize: '1.08rem', lineHeight: 2, marginBottom: '1.5rem', color: 'rgba(238,238,255,.68)' }}>
            

            I’m <strong style={{ color: 'var(--c2)' }}>Santanu Kumar Sabata</strong>, a WordPress developer who turns ideas into fast, reliable, and visually striking websites.
            With 9+ years of hands-on experience, I focus on clean code, seamless functionality, and user-first design.
            I believe great websites aren’t just built—they’re crafted to perform, engage, and grow businesses.


          </motion.p>
          <motion.p {...fadeLeft(.35)} style={{ fontSize: '1.08rem', lineHeight: 2, marginBottom: '1.5rem', color: 'rgba(238,238,255,.68)' }}>
            From WordPress powerhouses to React applications, I bring a full-stack mindset to every project.
            I love turning complex problems into elegant, scalable solutions that just <em style={{ color: 'var(--c3)' }}>work</em>.
          </motion.p>

          {/* Skills chips */}
          <motion.div
            id="skills"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: .4 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '.7rem', marginTop: '2.2rem' }}
          >
            {skills.map((s, i) => (
              <motion.span
                key={s}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: .05 * i, duration: .4, ease: [0.34, 1.56, 0.64, 1] }}
                whileHover={{ y: -3, scale: 1.06 }}
                data-hover
                style={{
                  padding: '.5rem 1.3rem',
                  background: 'rgba(123,79,212,.09)',
                  border: '1px solid rgba(123,79,212,.28)',
                  borderRadius: '30px',
                  fontSize: '.7rem', letterSpacing: '1px',
                  fontFamily: "'Montserrat',sans-serif",
                  fontWeight: 700, textTransform: 'uppercase',
                  cursor: 'none',
                  transition: 'all .3s',
                  position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--c2)'
                  e.currentTarget.style.boxShadow = '0 0 22px rgba(0,212,200,.25)'
                  e.currentTarget.style.background = 'rgba(0,212,200,.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(123,79,212,.28)'
                  e.currentTarget.style.boxShadow = ''
                  e.currentTarget.style.background = 'rgba(123,79,212,.09)'
                }}
              >
                {s}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* ── Right: Photo ── */}
        <motion.div
          initial={{ scale: .82, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
          style={{ position: 'relative' }}
        >
          {/* Gradient border frame */}
          <div style={{
            position: 'absolute', inset: '-3px', borderRadius: '26px',
            background: 'var(--g1)', zIndex: 0, filter: 'blur(1px)',
          }} />
          {/* Aura */}
          <div className="animate-auraPulse" style={{
            position: 'absolute', inset: '-45px', borderRadius: '50px',
            background: 'radial-gradient(ellipse at center,rgba(123,79,212,.3) 0%,rgba(0,212,200,.2) 42%,transparent 68%)',
            zIndex: -1,
          }} />
          {/* Photo placeholder (users replace with profile.png) */}
          <div style={{
            width: '100%', aspectRatio: '3/4',
            maxHeight: '680px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg,rgba(123,79,212,.25) 0%,rgba(0,212,200,.15) 100%)',
            backgroundImage: "url('projectimg/founder-image.png')",
            backgroundPosition: 'center top',
            backgroundSize: 'cover',
            position: 'relative', zIndex: 1,
            boxShadow: '0 30px 90px rgba(0,0,0,.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {/* Fallback monogram */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: '.3',
            }}>
              <span style={{
                fontFamily: "'Montserrat',sans-serif",
                fontSize: 'clamp(6rem,20vw,12rem)', fontWeight: 900,
                background: 'var(--g1)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}></span>
            </div>
          </div>

          {/* Float card 1 */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: .7, duration: .7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <FloatCard num="500+" label="Projects Done" style={{ top: '2.5rem', left: '-3rem', animationDelay: '0s' }} />
          </motion.div>

          {/* Float card 1 */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: .7, duration: .7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <FloatCard num="100+" label="Clients With Me" style={{ top: '25.5rem', left: '-3rem', animationDelay: '0s' }} />
          </motion.div>

          {/* Float card 2 */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: .95, duration: .7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <FloatCard num="15+" label="Years Experience" style={{ bottom: '3rem', right: '-3rem', animationDelay: '.8s' }} />
          </motion.div>

          {/* Float card 3 */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: .95, duration: .7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <FloatCard num="25+" label="Different Skills" style={{ bottom: '20rem', right: '-6rem', animationDelay: '.8s' }} />
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  )
}
