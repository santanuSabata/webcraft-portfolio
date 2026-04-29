import { useEffect } from 'react'
import { useTheme, useParticles, useCursor } from './hooks'
import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import About           from './components/About'
import Projects        from './components/Projects'
import Contact         from './components/Contact'
import Footer          from './components/Footer'
import WhatsAppButton  from './components/WhatsAppButton'
import SkillsCate      from './components/SkillsCate'
import Experience      from './components/Experience'
import Services        from './components/Services'
import Certifications  from './components/Certifications'
import Testimonials    from './components/Testimonials'
import ScrollButton    from './components/ScrollButton'

export default function App() {
  const [dark, toggleDark] = useTheme()

  // Start particle canvas and custom cursor
  useParticles()
  useCursor()

  // Re-wire cursor hover after every render (new buttons may appear)
  useEffect(() => {
    const addHover = () => document.body.classList.add('h-hover')
    const rmHover  = () => document.body.classList.remove('h-hover')
    const els = document.querySelectorAll('a,button,[data-hover]')
    els.forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', rmHover)
    })
    return () => {
      els.forEach(el => {
        el.removeEventListener('mouseenter', addHover)
        el.removeEventListener('mouseleave', rmHover)
      })
    }
  })

  return (
    <>
      {/* Particle background canvas */}
      <canvas id="bgCanvas" aria-hidden="true" />

      {/* Custom cursor elements */}
      <div id="cur-dot"  aria-hidden="true" />
      <div id="cur-ring" aria-hidden="true" />

      {/* App shell */}
      <Navbar dark={dark} toggleDark={toggleDark} />
      <main>
        <Hero />
        <About />
        <Certifications />
        <SkillsCate />
        <Experience />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

      {/* Floating WhatsApp button */}
      <WhatsAppButton />
      <ScrollButton />
    </>
  )
}