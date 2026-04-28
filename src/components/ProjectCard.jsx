import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function ProjectCard({ project }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onEnter = () => {
      gsap.to(el, { y: -4, duration: 0.22, ease: 'power2.out' })
      gsap.to(el.querySelector('[data-glow]'), {
        opacity: 1,
        duration: 0.22,
        ease: 'power2.out',
      })
    }
    const onLeave = () => {
      gsap.to(el, { y: 0, duration: 0.22, ease: 'power2.out' })
      gsap.to(el.querySelector('[data-glow]'), {
        opacity: 0,
        duration: 0.22,
        ease: 'power2.out',
      })
    }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <article
      ref={ref}
      data-mm="card"
      className="group relative glass mm-card rounded-2xl p-6 shadow-glass"
    >
      <div data-mm-glow className="mm-glow" />
      <div
        data-glow
        className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/25 to-primary-2/20 blur-xl opacity-0 transition-opacity"
      />
      <div className="relative">
        <h3 data-mm="text" className="mm-text text-lg font-semibold text-fg">
          {project.name}
        </h3>
        <p data-mm="text" className="mm-text mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full bg-card/60 px-3 py-1 text-xs text-fg ring-1 ring-border/70 backdrop-blur-glass"
            >
              {t}
            </span>
          ))}
        </div>

        {project.highlights?.length ? (
          <ul className="mt-5 space-y-2 text-sm text-muted">
            {project.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.links?.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-card/55 px-3 py-2 text-sm text-fg ring-1 ring-border/70 backdrop-blur-glass transition hover:bg-card/75"
            >
              Live demo
            </a>
          ) : null}
          {project.links?.github ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-card/55 px-3 py-2 text-sm text-fg ring-1 ring-border/70 backdrop-blur-glass transition hover:bg-card/75"
            >
              Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

