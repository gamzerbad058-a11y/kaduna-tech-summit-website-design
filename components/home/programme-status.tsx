import Link from 'next/link'
import { ArrowRight, Mic2, ListChecks } from 'lucide-react'
import { Eyebrow } from '@/components/site/brand-motifs'

const items = [
  {
    icon: Mic2,
    title: 'Speakers announced soon',
    body: 'We are confirming founders, operators, investors and policymakers. Experts can apply to speak.',
    cta: { label: 'Become a speaker', href: '/become-a-speaker' },
  },
  {
    icon: ListChecks,
    title: 'Agenda being curated',
    body: 'The full programme, with session times in WAT, will be published here once confirmed.',
    cta: { label: 'View agenda page', href: '/agenda' },
  },
]

export function ProgrammeStatus() {
  return (
    <section aria-labelledby="programme-title" className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
      <div className="flex flex-col gap-4">
        <Eyebrow>Programme</Eyebrow>
        <h2 id="programme-title" className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
          The stage is being set.
        </h2>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="flex flex-col gap-5 rounded-lg border border-border p-8">
            <item.icon className="size-6 text-primary" aria-hidden="true" />
            <h3 className="text-2xl font-bold">{item.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{item.body}</p>
            <Link href={item.cta.href} className="mt-auto inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
              {item.cta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
