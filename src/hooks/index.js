import { useState, useEffect, useRef, useCallback } from 'react'

// ── Dark/light mode ────────────────────────────────────────────────────────
export function useTheme() {
  const [dark, setDark] = useState(true)
  useEffect(() => {
    document.documentElement.classList.toggle('light', !dark)
  }, [dark])
  return [dark, () => setDark(d => !d)]
}

// ── Nav scroll state ───────────────────────────────────────────────────────
export function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [threshold])
  return scrolled
}

// ── Smooth-scroll to anchor ────────────────────────────────────────────────
export function useSmoothScroll() {
  return useCallback((href) => {
    const target = document.querySelector(href)
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])
}

// ── Custom cursor (desktop only) ───────────────────────────────────────────
export function useCursor() {
  useEffect(() => {
    const isMobile = window.innerWidth <= 968 || 'ontouchstart' in window
    if (isMobile) return

    const dot  = document.getElementById('cur-dot')
    const ring = document.getElementById('cur-ring')
    if (!dot || !ring) return

    let rx = 0, ry = 0
    const move = (e) => {
      const { clientX: x, clientY: y } = e
      dot.style.left = x + 'px'
      dot.style.top  = y + 'px'
      // Lag ring behind with lerp via rAF
      rx += (x - rx) * 0.15
      ry += (y - ry) * 0.15
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
    }

    let raf
    const lerp = () => {
      raf = requestAnimationFrame(lerp)
    }
    lerp()

    const addHover = () => document.body.classList.add('h-hover')
    const rmHover  = () => document.body.classList.remove('h-hover')

    document.addEventListener('mousemove', move)
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', rmHover)
    })

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', move)
    }
  }, [])
}

// ── Particle canvas ────────────────────────────────────────────────────────
export function useParticles() {
  useEffect(() => {
    const isMobile = window.innerWidth <= 968 || 'ontouchstart' in window
    if (isMobile) return

    const canvas = document.getElementById('bgCanvas')
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let W, H, particles = [], raf
    const mouse = { x: -9999, y: -9999 }
    const COLORS = [
      'rgba(123,79,212,', 'rgba(0,212,200,',
      'rgba(168,240,96,', 'rgba(155,89,245,',
    ]

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY }, { passive: true })

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * W; this.y = Math.random() * H
        this.r = Math.random() * 1.5 + .3
        this.vx = (Math.random() - .5) * .35; this.vy = (Math.random() - .5) * .35
        this.c = COLORS[Math.floor(Math.random() * COLORS.length)]
        this.alpha = Math.random() * .5 + .1
        this.life = Math.random() * 200 + 100; this.age = 0
      }
      update() {
        this.age++
        if (this.age > this.life) { this.reset(); return }
        const dx = this.x - mouse.x, dy = this.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          const f = .4 * (1 - dist / 120)
          this.vx += dx / dist * f; this.vy += dy / dist * f
        }
        this.vx *= .995; this.vy *= .995
        this.x += this.vx; this.y += this.vy
        if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset()
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = this.c + this.alpha + ')'
        ctx.fill()
      }
    }

    const drawLines = (pts) => {
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 130) {
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(123,79,212,${.12 * (1 - d / 130)})`
            ctx.lineWidth = .5
            ctx.stroke()
          }
        }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    const loop = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => p.update())
      drawLines(particles)
      particles.forEach(p => p.draw())
      raf = requestAnimationFrame(loop)
    }
    loop()

    const vis = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else loop()
    }
    document.addEventListener('visibilitychange', vis)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', vis)
    }
  }, [])
}
