import { useEffect, useRef } from 'react'

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
}

function readRgbVar(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const parts = raw.split(/\s+/).map((n) => Number(n))
  const r = Number.isFinite(parts[0]) ? parts[0] : fallback.r
  const g = Number.isFinite(parts[1]) ? parts[1] : fallback.g
  const b = Number.isFinite(parts[2]) ? parts[2] : fallback.b
  return { r, g, b }
}

export function ParticlesBackground() {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const particlesRef = useRef([])

  useEffect(() => {
    if (prefersReducedMotion()) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.max(1, window.devicePixelRatio || 1)
    let w = 0
    let h = 0

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const seed = () => {
      const density = Math.min(1200, Math.max(500, Math.floor((w * h) / 22000)))
      const arr = []

      for (let i = 0; i < density; i++) {
        arr.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 2.2 + Math.random() * 2.5,

          vx: (-0.25 + Math.random() * 0.5) * (w / 1200),
          vy: (-0.15 + Math.random() * 0.3) * (h / 900),

          // 🔥 softer opacity (fix for all themes)
          a: 0.25 + Math.random() * 0.35,
        })
      }

      particlesRef.current = arr
    }

    resize()
    seed()

    const handleResize = () => {
      resize()
      seed()
    }

    window.addEventListener('resize', handleResize)

    const themeObs = new MutationObserver(() => {
      seed()
    })

    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    const tick = () => {
      rafRef.current = requestAnimationFrame(tick)
      const particles = particlesRef.current

      ctx.clearRect(0, 0, w, h)

      // 🎨 softer color tones (less dark)
      const primary = readRgbVar('--c-primary', {
        r: 99,
        g: 102,
        b: 241,
      })

      const primary2 = readRgbVar('--c-primary-2', {
        r: 129,
        g: 140,
        b: 248,
      })

      // ✨ subtle glow (not heavy)
      ctx.shadowBlur = 6
      ctx.shadowColor = `rgba(${primary.r},${primary.g},${primary.b},0.3)`

      // 🔵 particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        p.x += p.vx
        p.y += p.vy

        if (p.x < -40) p.x = w + 40
        if (p.x > w + 40) p.x = -40
        if (p.y < -40) p.y = h + 40
        if (p.y > h + 40) p.y = -40

        const useAlt = i % 3 === 0
        const c = useAlt ? primary2 : primary

        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},${p.a})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // 🔗 connections (lighter lines)
      ctx.shadowBlur = 0
      ctx.lineWidth = 1

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j += 5) {
          const a = particles[i]
          const b = particles[j]

          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist2 = dx * dx + dy * dy

          if (dist2 > 160 * 160) continue

          const t = 1 - dist2 / (160 * 160)

          ctx.strokeStyle = `rgba(${primary.r},${primary.g},${primary.b},${0.15 * t})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      themeObs.disconnect()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
      style={{
        mixBlendMode: 'normal', // 🔥 best for all themes (no over-dark effect)
      }}
    />
  )
}