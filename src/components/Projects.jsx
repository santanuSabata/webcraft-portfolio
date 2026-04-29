import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data'

// ── Tab bar ────────────────────────────────────────────────────────────────
function TabBar({ active, setActive }) {
  const counts = {
    all:      projects.length,
    active:   projects.filter(p => p.status === 'active').length,
    inactive: projects.filter(p => p.status === 'inactive').length,
  }
  const tabs = ['all', 'active', 'inactive']

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '.8rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          data-hover
          style={{
            fontFamily: "'Montserrat',sans-serif",
            fontSize: '1rem', padding: '.8rem 2.4rem',
            borderRadius: '50px', cursor: 'none',
            fontWeight: 700, textTransform: 'uppercase',
            transition: 'all .35s', position: 'relative',
            border: active === tab ? 'none' : '1.5px solid rgba(255,255,255,.1)',
            background: active === tab
              ? 'linear-gradient(135deg,#7B4FD4,#00D4C8)'
              : 'rgba(255,255,255,.03)',
            color: active === tab ? '#fff' : 'rgba(238,238,255,.5)',
            boxShadow: active === tab
              ? '0 4px 35px rgba(123,79,212,.55),0 0 70px rgba(0,212,200,.15)'
              : 'none',
          }}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
          <span style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '20px', height: '20px', borderRadius: '50%',
            fontSize: '.68rem', fontWeight: 700,
            background: 'rgba(255,255,255,.22)', marginLeft: '7px',
          }}>
            {counts[tab]}
          </span>
        </button>
      ))}
    </div>
  )
}

// ── Single project card ────────────────────────────────────────────────────
function ProjectCard({ project, index, onImageClick }) {
  const cardRef = useRef(null)
  const hasLink = project.link && project.link !== '#'

  // 3D tilt on mousemove
  const handleMouseMove = useCallback((e) => {
    const r = cardRef.current?.getBoundingClientRect()
    if (!r) return
    const x = (e.clientX - r.left) / r.width - .5
    const y = (e.clientY - r.top)  / r.height - .5
    cardRef.current.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`
  }, [])

  const handleMouseLeave = () => {
    if (cardRef.current)
      cardRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)'
  }

  return (
    <motion.div
      layout
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 40, opacity: 0 }}
      transition={{ duration: .5, ease: 'easeOut' }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-hover
      style={{
        position: 'relative',
        background: 'rgba(255,255,255,.024)',
        border: '1px solid rgba(255,255,255,.07)',
        borderRadius: '22px', overflow: 'hidden',
        cursor: 'none',
        display: 'flex', flexDirection: 'column',
        transformStyle: 'preserve-3d',
        transition: 'box-shadow .4s,border-color .4s,transform .35s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 28px 80px rgba(0,0,0,.6),0 0 0 1px rgba(0,212,200,.35),0 0 70px rgba(123,79,212,.25)'
        e.currentTarget.style.borderColor = 'rgba(0,212,200,.35)'
      }}
    >
      {/* Card number badge */}
      <div style={{
        position: 'absolute', top: '14px', left: '14px', zIndex: 10,
        width: '36px', height: '36px', borderRadius: '50%',
        background: 'linear-gradient(135deg,#7B4FD4,#00D4C8)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'Montserrat',sans-serif", fontSize: '1rem', color: '#fff',
        boxShadow: '0 4px 20px rgba(123,79,212,.55)', fontWeight: 700,
      }}>
        {index + 1}
      </div>

      {/* Status badge */}
      <div style={{
        position: 'absolute', top: '14px', right: '14px', zIndex: 10,
        display: 'inline-flex', alignItems: 'center', gap: '.45rem',
        padding: '.3rem .9rem', borderRadius: '20px',
        fontFamily: "'Montserrat',sans-serif", fontSize: '.72rem', letterSpacing: '1.5px',
        backdropFilter: 'blur(14px)',
        background: project.status === 'active' ? '#00d4c8' : '#7b4fd4',
        border: project.status === 'active'
          ? '1px solid rgba(0,212,200,.5)'
          : '1px solid rgba(123,79,212,.4)',
        color: project.status === 'active' ? '#000' : '#fff',
        boxShadow: project.status === 'active' ? '0 0 22px rgba(0,212,200,.15)' : 'none',
      }}>
        <span className={project.status === 'active' ? 'animate-blink' : ''} style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: project.status === 'active' ? '#4a5050' : '#fff',
          display: 'inline-block',
          boxShadow: project.status === 'active' ? '0 0 8px var(--c2)' : 'none',
        }} />
        {project.status === 'active' ? 'Active' : 'Inactive'}
      </div>

      {/* Scrollable image */}
      <div
        className="project-image-container"
        onClick={() => onImageClick(project)}
        style={{ cursor: 'none', backgroundColor: '#08081a', flexShrink: 0, position: 'relative' }}
      >
        <img
          src={project.img}
          alt={project.name}
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          onError={e => {
            // Fallback gradient when image is missing
            e.currentTarget.style.display = 'none'
            e.currentTarget.parentElement.style.background =
              'linear-gradient(135deg,rgba(123,79,212,.2),rgba(0,212,200,.1))'
          }}
        />
        {/* Scroll hint */}
        <div style={{
          position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)',
          background: 'rgba(4,4,16,.9)', border: '1px solid rgba(0,212,200,.4)',
          color: 'var(--c2)', padding: '.35rem 1rem', borderRadius: '20px',
          fontSize: '.68rem', fontFamily: "'Montserrat',sans-serif", letterSpacing: '1px',
          pointerEvents: 'none', backdropFilter: 'blur(12px)',
          boxShadow: '0 0 22px rgba(0,212,200,.2)',
        }}>
          Scroll to explore ↓
        </div>
      </div>

      {/* Info area */}
      <div style={{ padding: '1.4rem 1.8rem 1.8rem', display: 'flex', flexDirection: 'column', gap: '.8rem', flex: 1 }}>
        <h3 style={{
          fontFamily: "'Montserrat',sans-serif",
          fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase',
          background: 'linear-gradient(135deg,#7B4FD4,#00D4C8)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          lineHeight: 1.3,
        }}>
          {project.name}
        </h3>

        {hasLink ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            className="btn-shine-effect"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '.5rem',
              padding: '.5rem 1.4rem', borderRadius: '8px',
              background: 'linear-gradient(135deg,#7B4FD4,#00D4C8)',
              color: '#fff', textDecoration: 'none',
              fontFamily: "'Montserrat',sans-serif", fontSize: '.8rem',
              fontWeight: 700, textTransform: 'uppercase',
              width: 'fit-content', boxShadow: '0 4px 24px rgba(123,79,212,.55)',
              transition: 'transform .3s,box-shadow .3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 35px rgba(123,79,212,.55)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 24px rgba(123,79,212,.55)' }}
          >
            Visit Now
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        ) : (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '.5rem',
            padding: '.5rem 1.4rem', borderRadius: '8px',
            background: 'rgba(255,255,255,.06)',
            border: '1px solid rgba(255,255,255,.1)',
            color: 'rgba(255,255,255,.28)',
            fontFamily: "'Montserrat',sans-serif", fontSize: '.8rem',
            fontWeight: 700, textTransform: 'uppercase',
            width: 'fit-content',
          }}>
            Not Available
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
            </svg>
          </span>
        )}
      </div>
    </motion.div>
  )
}

// ── Lightbox ───────────────────────────────────────────────────────────────
function Lightbox({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="lightbox"
      style={{ cursor: 'none' }}
    >
      {/* Title */}
      <div style={{
        position: 'fixed', top: '1.8rem', left: '1.8rem', zIndex: 10001,
        fontFamily: "'Montserrat',sans-serif", fontSize: '1.6rem', fontWeight: 800,
        textTransform: 'uppercase',
        background: 'linear-gradient(135deg,#7B4FD4,#00D4C8)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        pointerEvents: 'none',
      }}>
        {project.name}
      </div>
      {/* Close */}
      <button
        onClick={onClose}
        data-hover
        style={{
          position: 'fixed', top: '1.5rem', right: '1.5rem', zIndex: 10001,
          width: '46px', height: '46px', borderRadius: '50%',
          background: 'linear-gradient(135deg,#7B4FD4,#00D4C8)',
          border: 'none', color: '#fff', fontSize: '1.4rem', cursor: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 24px rgba(123,79,212,.55)',
          transition: 'transform .3s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'rotate(90deg) scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = ''}
      >
        ✕
      </button>
      {/* Image */}
      <motion.img
        initial={{ scale: .9 }}
        animate={{ scale: 1 }}
        src={project.img}
        alt={project.name}
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '90vw', maxHeight: '88vh',
          borderRadius: '14px',
          boxShadow: '0 30px 100px rgba(0,0,0,.85),0 0 0 1px rgba(123,79,212,.25)',
          cursor: 'none',
        }}
      />
    </motion.div>
  )
}

// ── Projects section ───────────────────────────────────────────────────────
export default function Projects() {
  const [tab, setTab]       = useState('all')
  const [lightbox, setLbox] = useState(null)

  const visible = tab === 'all'
    ? projects
    : projects.filter(p => p.status === tab)

  return (
    <>
      <section
        id="projects"
        style={{
          padding: 'clamp(5rem,10vw,8rem) clamp(1rem,4vw,4rem)',
          minHeight: '100vh',
          background: 'var(--bg3)',
          position: 'relative',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}
      >
        {/* Top gradient line */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'var(--g3)', boxShadow: '0 0 28px rgba(0,212,200,.35)',
        }} />

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '.5rem' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '.7rem',
            fontSize: '.75rem', letterSpacing: '4px', textTransform: 'uppercase',
            color: 'var(--c2)', marginBottom: '.5rem',
          }}>
            <span style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg,transparent,var(--c2))' }} />
            My Work
            <span style={{ width: '30px', height: '1px', background: 'linear-gradient(90deg,var(--c2),transparent)' }} />
          </div>
        </motion.div>

        <motion.h2
          initial={{ y: 90, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            fontFamily: "'Montserrat',sans-serif",
            fontSize: 'clamp(2.5rem,5vw,60px)',
            textAlign: 'center', marginBottom: '1rem',
            letterSpacing: '5px', fontWeight: 900, textTransform: 'uppercase',
          }}
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        {/* Tabs */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: .2 }}
          style={{ width: '100%' }}
        >
          <TabBar active={tab} setActive={setTab} />
        </motion.div>

        {/* Cards grid */}
        <motion.div layout style={{
          width: '100%', maxWidth: '1300px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))',
          gap: '2rem',
        }}>
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard
                key={p.name}
                project={p}
                index={i}
                onImageClick={setLbox}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox project={lightbox} onClose={() => setLbox(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
