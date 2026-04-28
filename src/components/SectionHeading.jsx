export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10">
      {eyebrow ? (
        <p data-mm="text" className="mm-text mb-2 text-sm font-medium tracking-wide text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h2 data-mm="text" className="mm-text text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
        <span className="bg-gradient-to-r from-primary to-primary-2 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle ? (
        <p data-mm="text" className="mm-text mt-3 max-w-2xl text-base leading-relaxed text-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

