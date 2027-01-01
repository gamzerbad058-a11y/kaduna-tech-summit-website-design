import { Eyebrow, SummitArc } from '@/components/site/brand-motifs'

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro?: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-summit text-summit-foreground">
      <SummitArc className="absolute inset-0 -z-10 h-full w-full text-turquoise/50" />
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-16 md:px-6 md:py-24">
        <Eyebrow className="text-turquoise">{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">{title}</h1>
        {intro && <p className="max-w-2xl text-lg leading-relaxed text-pretty text-summit-foreground/80">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

export function EmptyState({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-border bg-muted/50 p-8 md:p-12">
      <h2 className="text-2xl font-bold text-balance">{title}</h2>
      <p className="max-w-xl leading-relaxed text-muted-foreground">{body}</p>
      {children}
    </div>
  )
}
