import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { event } from '@/lib/site'

export function FinalCta() {
  const subscribe = `mailto:${event.email}?subject=${encodeURIComponent('Subscribe me to KTS2027 updates')}`

  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
      <div className="flex flex-col items-start gap-8 border-l-0 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="font-mono text-sm text-primary">
            {event.dateLabel} · {event.location}
          </p>
          <h2 id="cta-title" className="text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
            Be in Kaduna when it happens.
          </h2>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/register"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-summit px-6 font-bold text-summit-foreground transition-colors hover:bg-cobalt"
          >
            Register Now
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={subscribe}
            className="inline-flex h-12 items-center justify-center rounded-md border border-border px-6 font-semibold hover:bg-muted"
          >
            Get summit updates
          </a>
        </div>
      </div>
    </section>
  )
}
