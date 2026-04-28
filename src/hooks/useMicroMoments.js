import { useEffect } from 'react'
import gsap from 'gsap'

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
}

export function useMicroMoments() {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const q = (el, sel) => el?.querySelector?.(sel)

    const onEnter = (e) => {
      const card = e.target.closest?.('[data-mm="card"]')
      if (card) {
        gsap.to(card, { y: -3, duration: 0.22, ease: 'power2.out' })
        gsap.to(q(card, '[data-mm-glow]'), { opacity: 1, duration: 0.22, ease: 'power2.out' })
      }

      const text = e.target.closest?.('[data-mm="text"]')
      if (text) {
        gsap.to(text, { y: -1, duration: 0.18, ease: 'power2.out' })
      }
    }

    const onLeave = (e) => {
      const card = e.target.closest?.('[data-mm="card"]')
      if (card) {
        gsap.to(card, { y: 0, duration: 0.22, ease: 'power2.out' })
        gsap.to(q(card, '[data-mm-glow]'), { opacity: 0, duration: 0.22, ease: 'power2.out' })
      }

      const text = e.target.closest?.('[data-mm="text"]')
      if (text) {
        gsap.to(text, { y: 0, duration: 0.18, ease: 'power2.out' })
      }
    }

    // Event delegation for “all text/containers” micro moments.
    document.addEventListener('pointerenter', onEnter, true)
    document.addEventListener('pointerleave', onLeave, true)
    return () => {
      document.removeEventListener('pointerenter', onEnter, true)
      document.removeEventListener('pointerleave', onLeave, true)
    }
  }, [])
}

