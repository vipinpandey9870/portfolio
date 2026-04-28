import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Container } from '../components/Container.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { ProjectCard } from '../components/ProjectCard.jsx'

gsap.registerPlugin(ScrollTrigger)

export function Projects({ profile }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-anim="project"]',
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
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div ref={ref}>
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            subtitle="A few projects that reflect my focus on scalable APIs, clean architecture, and responsive UIs."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {profile.projects.map((p) => (
              <div key={p.name} data-anim="project">
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

