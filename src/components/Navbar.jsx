import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrolled, useSmoothScroll } from '../hooks'
import { navLinks } from '../data'

// ── Moon / Sun icon ──────────────────────────────────────────────────────
const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
)
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
)

export default function Navbar({ dark, toggleDark }) {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const scroll = useSmoothScroll()

  const handleLink = (href) => {
    scroll(href)
    setOpen(false)
  }

  return (
    <>
      {/* Main nav */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut', delay: .15 }}
        style={{
          position: 'fixed', top: 0, width: '100%', zIndex: 1000,
          padding: '1.2rem clamp(1.2rem, 5vw, 5rem)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          transition: 'all .4s',
          ...(scrolled ? {
            background: 'rgba(4,4,20,.82)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            borderBottom: '1px solid rgba(123,79,212,.18)',
            boxShadow: '0 8px 60px rgba(0,0,0,.6)',
          } : {}),
        }}
      >
        {/* Logo */}
        <span
          className="font-montserrat font-black text-3xl select-none"
          style={{
            background: 'var(--g1)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 22px rgba(0,212,200,.6))',
          }}
        >
          SKS.
        </span>

        {/* Desktop nav links */}
        <ul className="hidden md:flex gap-9 list-none">
          {navLinks.map((l, i) => (
            <motion.li
              key={l.label}
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: .3 + i * .1, duration: .7, ease: 'easeOut' }}
            >
              <NavLink label={l.label} href={l.href} onClick={handleLink} />
            </motion.li>
          ))}
        </ul>

        {/* Right side: theme toggle + hamburger */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleDark}
            data-hover
            className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300"
            style={{
              background: 'rgba(0,212,200,.08)',
              border: '1px solid rgba(0,212,200,.25)',
              color: 'var(--c2)',
            }}
            aria-label="Toggle dark/light mode"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(o => !o)}
            data-hover
            className="md:hidden flex flex-col justify-between w-6 h-4 relative z-[1001]"
            aria-label="Open menu"
          >
            <span className={`block h-0.5 rounded transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}
              style={{ background: 'linear-gradient(90deg,#7B4FD4,#00D4C8)', boxShadow: '0 0 8px rgba(0,212,200,.5)' }} />
            <span className={`block h-0.5 rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`}
              style={{ background: 'linear-gradient(90deg,#7B4FD4,#00D4C8)' }} />
            <span className={`block h-0.5 rounded transition-all duration-300 ${open ? '-rotate-45 -translate-y-2.5' : ''}`}
              style={{ background: 'linear-gradient(90deg,#7B4FD4,#00D4C8)', boxShadow: '0 0 8px rgba(0,212,200,.5)' }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[998]"
              style={{ background: 'rgba(0,0,0,.7)', backdropFilter: 'blur(5px)' }}
            />
            <motion.div
              key="sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: .4, ease: [.4, 0, .2, 1] }}
              className="fixed top-0 right-0 w-[300px] h-full z-[999] flex flex-col pt-24"
              style={{
                background: 'rgba(4,4,18,.97)',
                backdropFilter: 'blur(28px)',
                borderLeft: '1px solid rgba(123,79,212,.22)',
              }}
            >
              <ul className="flex flex-col gap-7 list-none px-10 pt-6">
                {navLinks.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => handleLink(l.href)}
                      data-hover
                      className="font-montserrat font-black text-4xl bg-transparent border-0 p-0 transition-all duration-300 hover:drop-shadow-[0_0_14px_rgba(0,212,200,.6)]"
                      style={{
                        background: 'var(--g1)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Individual nav link with underline animation ───────────────────────────
function NavLink({ label, href, onClick }) {
  return (
    <button
      onClick={() => onClick(href)}
      data-hover
      className="relative font-montserrat font-semibold text-sm uppercase tracking-widest transition-colors duration-300 bg-transparent border-0 p-0 group"
      style={{ color: 'rgba(238,238,255,.65)' }}
      onMouseEnter={e => e.currentTarget.style.color = '#fff'}
      onMouseLeave={e => e.currentTarget.style.color = 'rgba(238,238,255,.65)'}
    >
      {label}
      <span
        className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
        style={{ background: 'var(--g1)', boxShadow: '0 0 12px rgba(0,212,200,.5)' }}
      />
    </button>
  )
}
