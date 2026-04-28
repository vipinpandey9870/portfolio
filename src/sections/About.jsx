import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Container } from '../components/Container.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'

gsap.registerPlugin(ScrollTrigger)

export function About({ profile }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-anim="about-card"]',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div ref={ref}>
          <SectionHeading
            eyebrow="About"
            title="Building backend systems with clean interfaces"
            subtitle="I like shipping reliable APIs and pairing them with fast, responsive UIs. Here’s a quick snapshot of my background."
          />

          <div className="grid gap-4 lg:grid-cols-3">
            <div data-anim="about-card" data-mm="card" className="glass mm-card rounded-2xl p-6 shadow-glass lg:col-span-2">
              <div data-mm-glow className="mm-glow" />
              <p data-mm="text" className="mm-text text-base leading-relaxed text-muted">
                {profile.summary}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { k: 'Architecture', v: 'MVC, clean separation of concerns' },
                  { k: 'Auth', v: 'JWT auth + protected routes' },
                  { k: 'Data', v: 'MongoDB schemas & performance' },
                  { k: 'DX', v: 'Postman testing + Git workflow' },
                ].map((it) => (
                  <div key={it.k} data-mm="card" className="relative rounded-xl bg-card/55 p-4 ring-1 ring-border/70 backdrop-blur-glass mm-card">
                    <div data-mm-glow className="mm-glow" />
                    <p data-mm="text" className="mm-text text-sm font-medium text-fg">{it.k}</p>
                    <p data-mm="text" className="mm-text mt-1 text-sm text-muted">{it.v}</p>
                  </div>
                ))}
              </div>
            </div>

            <div data-anim="about-card" data-mm="card" className="glass mm-card rounded-2xl p-6 shadow-glass">
              <div data-mm-glow className="mm-glow" />
              <p data-mm="text" className="mm-text text-sm font-medium text-fg">Quick info</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Location</dt>
                  <dd data-mm="text" className="mm-text text-fg">{profile.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Email</dt>
                  <dd data-mm="text" className="mm-text text-fg">{profile.email}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Phone</dt>
                  <dd data-mm="text" className="mm-text text-fg">{profile.phone}</dd>
                </div>
              </dl>

              <div className="mt-6 rounded-xl bg-gradient-to-br from-primary/20 to-primary-2/15 p-4 ring-1 ring-border/70">
                <p data-mm="text" className="mm-text text-sm text-muted">
                  Currently focused on building scalable APIs, role-based access control, and polished frontend experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

