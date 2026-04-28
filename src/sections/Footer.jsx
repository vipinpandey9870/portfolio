import { Container } from '../components/Container.jsx'

export function Footer({ profile }) {
  return (
    <footer className="border-t border-border/70 py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a className="text-muted hover:text-fg" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="text-muted hover:text-fg" href={`mailto:${profile.email}`}>
            Email
          </a>
          <a className="text-muted hover:text-fg" href="/Vipin_Resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </Container>
    </footer>
  )
}

