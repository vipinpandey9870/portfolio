import { Header } from './components/Header.jsx'
import { CursorTrail } from './components/CursorTrail.jsx'
import { ParticlesBackground } from './components/ParticlesBackground.jsx'
import { useScrollSpy } from './hooks/useScrollSpy.js'
import { useAutoTheme } from './hooks/useAutoTheme.js'
import { useMicroMoments } from './hooks/useMicroMoments.js'
import { profile } from './lib/profile.js'
import { SECTIONS } from './lib/sections.js'
import { Home } from './sections/Home.jsx'
import { About } from './sections/About.jsx'
import { Skills } from './sections/Skills.jsx'
import { Projects } from './sections/Projects.jsx'
import { Experience } from './sections/Experience.jsx'
import { Contact } from './sections/Contact.jsx'
import { Footer } from './sections/Footer.jsx'

export default function App() {
  useAutoTheme()
  useMicroMoments()
  const activeId = useScrollSpy(SECTIONS.map((s) => s.id))

  return (
    <div className="min-h-screen bg-bg text-fg">
      <ParticlesBackground />
      <CursorTrail />
      <Header sections={SECTIONS} activeId={activeId} />

      <main className="pt-[88px]">
        <Home profile={profile} />
        <About profile={profile} />
        <Skills profile={profile} />
        <Projects profile={profile} />
        <Experience profile={profile} />
        <Contact profile={profile} />
        <Footer profile={profile} />
      </main>
    </div>
  )
}
