import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function ThemeSwitcher({ theme, themes, onChange }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current,
      { y: -6, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
    )
  }, [])

  return (
    <div ref={ref} className="inline-flex items-center gap-2 rounded-xl bg-card/55 px-2 py-1 ring-1 ring-border/70 backdrop-blur-glass">
      <span className="hidden text-xs font-medium text-muted sm:inline">Theme</span>
      <select
        value={theme}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer rounded-lg bg-transparent px-2 py-1 text-sm text-fg outline-none"
        aria-label="Select theme"
      >
        {themes.map((t) => (
          <option key={t} value={t}>
            {t[0].toUpperCase() + t.slice(1)}
          </option>
        ))}
      </select>
    </div>
  )
}

