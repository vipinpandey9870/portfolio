import { forwardRef } from 'react'

export const Button = forwardRef(function Button(
  { as: Comp = 'button', className = '', variant = 'primary', ...props },
  ref
) {
  const base =
    'no-tap-highlight inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-0 disabled:opacity-60 disabled:pointer-events-none'

  const styles = {
    primary:
      'bg-gradient-to-r from-primary to-primary-2 text-white shadow-glass hover:translate-y-[-1px] hover:shadow-[0_18px_60px_rgba(0,0,0,.25)]',
    ghost:
      'bg-white/0 text-fg ring-1 ring-border/70 hover:bg-card/60 hover:ring-border',
  }

  return (
    <Comp ref={ref} className={`${base} ${styles[variant] ?? styles.primary} ${className}`} {...props} />
  )
})

