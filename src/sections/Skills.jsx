import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Container } from '../components/Container.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'

gsap.registerPlugin(ScrollTrigger)

function SkillPill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-card/60 px-3 py-1 text-sm text-fg ring-1 ring-border/70 backdrop-blur-glass">
      {children}
    </span>
  )
}

function SkillGroup({ title, items }) {
  return (
    <div className="glass rounded-2xl p-6 shadow-glass">
      <p className="text-sm font-semibold text-fg">{title}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((s) => (
          <SkillPill key={s}>{s}</SkillPill>
        ))}
      </div>
    </div>
  )
}

export function Skills({ profile }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-anim="skill"]',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div ref={ref}>
          <SectionHeading
            eyebrow="Skills"
            title="Tools I use to ship"
            subtitle="A practical stack for building MERN apps: APIs, auth, clean UI, and deploy-ready workflows."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div data-anim="skill">
              <SkillGroup title="Languages" items={profile.skills.languages} />
            </div>
            <div data-anim="skill">
              <SkillGroup title="Frontend" items={profile.skills.frontend} />
            </div>
            <div data-anim="skill">
              <SkillGroup title="Backend" items={profile.skills.backend} />
            </div>
            <div data-anim="skill">
              <SkillGroup title="Database & Tools" items={[...profile.skills.database, ...profile.skills.tools]} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

