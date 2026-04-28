import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { Container } from './Container.jsx'
import { Button } from './Button.jsx'

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Header({ sections, activeId }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)
  const backdropRef = useRef(null)

  const items = useMemo(() => sections ?? [], [sections])

  useEffect(() => {
    if (!panelRef.current || !backdropRef.current) return

    const panel = panelRef.current
    const backdrop = backdropRef.current

    if (open) {
      gsap.killTweensOf([panel, backdrop])
      gsap.set(backdrop, { display: 'block' })
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power1.out' })
      gsap.fromTo(
        panel,
        { y: -18, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.24, ease: 'power2.out' }
      )
    } else {
      gsap.killTweensOf([panel, backdrop])
      gsap.to(panel, { y: -12, opacity: 0, duration: 0.16, ease: 'power2.in' })
      gsap.to(backdrop, {
        opacity: 0,
        duration: 0.16,
        ease: 'power1.in',
        onComplete: () => gsap.set(backdrop, { display: 'none' }),
      })
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-3 mt-3 rounded-2xl glass shadow-glass">
          <Container className="flex items-center justify-between py-3">
            <button
              className="no-tap-highlight group inline-flex items-center gap-2"
              onClick={() => scrollToId('home')}
              aria-label="Go to home"
              type="button"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-primary-2/20 ring-1 ring-border/70">
                <span className="text-sm font-semibold tracking-tight text-fg">VP</span>
              </span>
              <span className="hidden text-sm font-semibold text-fg sm:inline">Vipin Pandey</span>
            </button>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              {items.map((it) => {
                const active = it.id === activeId
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => scrollToId(it.id)}
                    className={`no-tap-highlight rounded-xl px-3 py-2 text-sm transition ${
                      active
                        ? 'bg-card/70 text-fg ring-1 ring-border/70'
                        : 'text-muted hover:bg-card/60 hover:text-fg'
                    }`}
                  >
                    {it.label}
                  </button>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                as="a"
                href="/Vipin_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                variant="ghost"
                className="hidden md:inline-flex"
              >
                Resume
              </Button>

              <button
                type="button"
                className="no-tap-highlight inline-flex h-10 w-10 items-center justify-center rounded-xl bg-card/50 ring-1 ring-border/70 backdrop-blur-glass md:hidden"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="relative block h-4 w-5">
                  <span
                    className={`absolute left-0 top-0 h-[2px] w-full rounded bg-fg transition ${
                      open ? 'translate-y-[7px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[7px] h-[2px] w-full rounded bg-fg transition ${
                      open ? 'opacity-0' : ''
                    }`}
                  />
                  <span
                    className={`absolute left-0 bottom-0 h-[2px] w-full rounded bg-fg transition ${
                      open ? 'translate-y-[-7px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </Container>
        </div>
      </header>

      <div
        ref={backdropRef}
        className="fixed inset-0 z-40 hidden bg-black/40 backdrop-blur-sm md:hidden"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-x-0 top-[76px] z-50 px-3 md:hidden">
        <div
          ref={panelRef}
          className="glass mx-auto hidden max-w-6xl rounded-2xl p-2 shadow-glass"
          style={{ display: open ? 'block' : 'none', opacity: 0 }}
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {items.map((it) => {
              const active = it.id === activeId
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    scrollToId(it.id)
                  }}
                  className={`rounded-xl px-4 py-3 text-left text-sm transition ${
                    active ? 'bg-card/70 text-fg ring-1 ring-border/70' : 'text-muted hover:bg-card/60 hover:text-fg'
                  }`}
                >
                  {it.label}
                </button>
              )
            })}
            <div className="mt-2">
              <Button
                as="a"
                href="/Vipin_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                variant="primary"
                className="w-full"
              >
                View Resume
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}

