import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { Container } from '../components/Container.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { Button } from '../components/Button.jsx'

function buildMailto(email) {
  const subject = 'Hiring Inquiry'
  const body = 'Hello Vipin, I want to connect with you.'
  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function Contact({ profile }) {
  const mailto = useMemo(() => buildMailto(profile.email), [profile.email])
  const btnRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const el = btnRef.current
    if (!el) return
    const onEnter = () => gsap.to(el, { scale: 1.03, duration: 0.18, ease: 'power2.out' })
    const onLeave = () => gsap.to(el, { scale: 1, duration: 0.18, ease: 'power2.out' })
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something great"
          subtitle="The fastest way to reach me is email. The button below opens your default mail app with pre-filled details."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="glass rounded-2xl p-6 shadow-glass">
            <p className="text-sm font-semibold text-fg">Email</p>
            <p className="mt-2 text-sm text-muted">{profile.email}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button ref={btnRef} as="a" href={mailto}>
                Send Email
              </Button>
              <Button variant="ghost" as="a" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </Button>
            </div>

            <div className="mt-6 rounded-xl bg-card/55 p-4 text-sm text-muted ring-1 ring-border/70 backdrop-blur-glass">
              Tip: If the email client doesn’t open, your browser may be blocking `mailto:`. Try allowing popups or use the LinkedIn button.
            </div>
          </div>

         
        </div>
      </Container>
    </section>
  )
}

