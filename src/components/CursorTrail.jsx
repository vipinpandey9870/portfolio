import { useEffect, useRef, useState } from 'react'

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

export function CursorTrail() {
  const canvasRef = useRef(null)
  const pointsRef = useRef([])
  const rafRef = useRef(0)
  const lastRef = useRef({ x: 0, y: 0, t: 0 })
  const [mixBlendMode, setMixBlendMode] = useState('screen')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const readTrailRgb = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue('--c-trail').trim()
      const parts = raw.split(/\s+/).map((n) => Number(n))
      const r = Number.isFinite(parts[0]) ? parts[0] : 255
      const g = Number.isFinite(parts[1]) ? parts[1] : 255
      const b = Number.isFinite(parts[2]) ? parts[2] : 255
      return { r, g, b }
    }

    const updateBlend = () => {
      const theme = document.documentElement.dataset.theme
      setMixBlendMode(theme === 'morning' ? 'multiply' : 'screen')
    }

    updateBlend()
    const themeObs = new MutationObserver(updateBlend)
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const dpr = Math.max(1, window.devicePixelRatio || 1)
    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const onMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      const t = performance.now()

      const { x: lx, y: ly, t: lt } = lastRef.current
      const dt = Math.max(16, t - (lt || t))
      const dx = x - lx
      const dy = y - ly
      const speed = Math.sqrt(dx * dx + dy * dy) / dt

      lastRef.current = { x, y, t }

      const alpha = clamp(0.12 + speed * 0.6, 0.08, 0.35)
      const size = clamp(10 + speed * 120, 10, 42)

      pointsRef.current.push({ x, y, t, alpha, size })
      if (pointsRef.current.length > 80) pointsRef.current.shift()
    }

    window.addEventListener('pointermove', onMove, { passive: true })

    const tick = () => {
      rafRef.current = requestAnimationFrame(tick)
      const points = pointsRef.current
      if (!points.length) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const { r, g: gg, b } = readTrailRgb()
      const now = performance.now()
      const maxAge = 450

      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        const age = now - p.t
        if (age > maxAge) continue
        const k = 1 - age / maxAge

        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * (0.9 + (1 - k) * 0.6))
        grd.addColorStop(0, `rgba(${r},${gg},${b},${0.04 * k})`)
        grd.addColorStop(0.2, `rgba(${r},${gg},${b},${p.alpha * k})`)
        grd.addColorStop(1, `rgba(${r},${gg},${b},0)`)

        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * (0.6 + (1 - k) * 0.4), 0, Math.PI * 2)
        ctx.fill()
      }

      pointsRef.current = points.filter((p) => now - p.t <= maxAge)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      themeObs.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] opacity-60"
      style={{ mixBlendMode }}
    />
  )
}

