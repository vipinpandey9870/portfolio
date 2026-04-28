import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'vipin.theme'

export const THEMES = /** @type {const} */ (['morning', 'evening', 'night'])

function isTheme(value) {
  return THEMES.includes(value)
}

export function useTheme() {
  const initial = useMemo(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isTheme(saved) ? saved : 'morning'
  }, [])

  const [theme, setTheme] = useState(initial)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return { theme, setTheme, themes: THEMES }
}

