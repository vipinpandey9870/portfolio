import { useEffect, useMemo, useState } from 'react'

function getThemeFromHour(hour) {
  // Morning: 05:00–15:59, Evening: 16:00–19:59, Night: 20:00–04:59
  if (hour >= 5 && hour < 16) return 'morning'
  if (hour >= 16 && hour < 20) return 'evening'
  return 'night'
}

export function useAutoTheme() {
  const initial = useMemo(() => getThemeFromHour(new Date().getHours()), [])
  const [theme, setTheme] = useState(initial)

  useEffect(() => {
    const apply = () => setTheme(getThemeFromHour(new Date().getHours()))
    apply()

    // Re-check periodically so theme updates without refresh.
    const id = window.setInterval(apply, 60 * 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const isDark = theme !== 'morning'
  return { theme, isDark }
}

