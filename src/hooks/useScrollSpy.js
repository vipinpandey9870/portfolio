import { useEffect, useMemo, useState } from 'react'

/**
 * Returns the active section id based on what's in view.
 * Uses IntersectionObserver for performance.
 */
export function useScrollSpy(sectionIds, { rootMargin = '-30% 0px -60% 0px' } = {}) {
  const ids = useMemo(() => sectionIds.filter(Boolean), [sectionIds])
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!els.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id)
      },
      { rootMargin, threshold: [0.1, 0.2, 0.3, 0.4, 0.5] }
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, rootMargin])

  return activeId
}

