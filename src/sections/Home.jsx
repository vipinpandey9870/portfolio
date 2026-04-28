import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Container } from '../components/Container.jsx'
import { Button } from '../components/Button.jsx'

export function Home({ profile }) {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!rootRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="scroll-mt-24">
      <div className="bg-hero">
        <Container className="pb-16 pt-28 sm:pt-32">
          <div ref={rootRef} className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p data-hero className="inline-flex items-center gap-2 rounded-full bg-card/55 px-4 py-2 text-sm text-muted ring-1 ring-border/70 backdrop-blur-glass">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {profile.location}
              </p>

              <h1 data-hero className="mt-6 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
                {profile.name}
                <span className="block bg-gradient-to-r from-primary to-primary-2 bg-clip-text text-transparent">
                  {profile.headline}
                </span>
              </h1>

              <p data-hero className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.summary}
              </p>

              <div data-hero className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View projects
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Contact
                </Button>
              </div>

              <div data-hero className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <a className="underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <span className="text-border/80">•</span>
                <a className="underline-offset-4 hover:underline" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                  {profile.phone}
                </a>
                <span className="text-border/80">•</span>
                <a
                  className="underline-offset-4 hover:underline"
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="glass rounded-3xl p-6 shadow-glass">
                <div className="grid gap-4">
                  <div className="rounded-2xl bg-gradient-to-br from-primary/25 to-primary-2/20 p-5 ring-1 ring-border/70">
                    <p className="text-sm font-medium text-fg">Focus</p>
                    <p className="mt-1 text-sm text-muted">
                      REST APIs • Auth • MongoDB • Scalable backend • Clean React UI
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {['Node.js', 'Express', 'MongoDB', 'React'].map((t) => (
                      <div
                        key={t}
                        className="rounded-2xl bg-card/60 p-4 text-sm text-fg ring-1 ring-border/70 backdrop-blur-glass"
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-r from-primary/20 to-primary-2/20 blur-2xl" />
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}

