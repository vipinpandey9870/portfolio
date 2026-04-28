import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Container } from '../components/Container.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'

gsap.registerPlugin(ScrollTrigger)

export function Experience({ profile }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-anim="xp"]',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div ref={ref}>
          <SectionHeading
            eyebrow="Experience"
            title="Where I’ve worked"
            subtitle="Hands-on backend development focused on maintainability, API quality, and clean delivery."
          />

          <div className="grid gap-4">
            {profile.experience.map((xp) => (
              <div key={`${xp.company}-${xp.title}`} data-anim="xp" className="glass rounded-2xl p-6 shadow-glass">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-fg">{xp.title}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {xp.company} • {xp.location}
                    </p>
                  </div>
                  <p className="text-sm text-muted">
                    {xp.start} — {xp.end}
                  </p>
                </div>
                <ul className="mt-5 space-y-2 text-sm text-muted">
                  {xp.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

