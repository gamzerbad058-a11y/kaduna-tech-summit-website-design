import { cn } from '@/lib/utils'

/** Slanted "digital accent" blocks, echoing the pixels above the A in the logo. */
export function PixelCluster({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('grid w-max grid-cols-3 gap-1.5', className)}>
      <span className="col-start-3 size-4 -skew-x-12 bg-primary" />
      <span className="col-start-2 size-5 -skew-x-12 bg-turquoise" />
      <span className="col-start-3 size-3 -skew-x-12 self-end bg-primary/70" />
      <span className="col-start-1 size-3 -skew-x-12 self-end bg-turquoise/70" />
    </div>
  )
}

/** The summit swoosh: a wide elliptical arc taken from the logo's orbit stroke. */
export function SummitArc({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      fill="none"
      preserveAspectRatio="none"
      className={cn('pointer-events-none', className)}
    >
      <path d="M-40 520 C 260 120, 860 20, 1240 150" stroke="currentColor" strokeWidth="26" strokeLinecap="round" />
      <path d="M-40 580 C 300 220, 860 110, 1240 230" stroke="currentColor" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase', className)}>
      <span aria-hidden="true" className="h-0.5 w-8 bg-current" />
      {children}
    </p>
  )
}
