import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { PixelCluster } from '@/components/site/brand-motifs'
import { event } from '@/lib/site'

export function Sponsorship() {
  return (
    <section aria-labelledby="sponsor-title" className="relative overflow-hidden bg-summit text-summit-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <PixelCluster />
          <h2 id="sponsor-title" className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Put your brand in the room where Northern Nigeria&apos;s tech future is decided.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-summit-foreground/80">
            Sponsorship and exhibition opportunities connect your organisation with up to{' '}
            {event.targetAttendance.toLocaleString('en-NG')} founders, developers, investors and decision-makers.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/sponsorship"
              className="inline-flex h-12 items-center justify-center rounded-md bg-summit-foreground px-6 font-semibold text-summit transition-colors hover:bg-turquoise hover:text-midnight"
            >
              Become a Sponsor
            </Link>
            <Link
              href="/exhibition"
              className="inline-flex h-12 items-center justify-center rounded-md border border-summit-foreground/40 px-6 font-semibold transition-colors hover:border-turquoise hover:text-turquoise"
            >
              Become an Exhibitor
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-lg border border-summit-foreground/15 bg-midnight/50 p-6">
          <p className="text-sm font-semibold tracking-widest text-turquoise uppercase">Partnerships team</p>
          <a href={`mailto:${event.email}`} className="flex items-center gap-3 text-lg font-semibold break-all hover:text-turquoise">
            <Mail className="size-5 shrink-0 text-turquoise" aria-hidden="true" />
            {event.email}
          </a>
          <a href={event.phoneHref} className="flex items-center gap-3 text-lg font-semibold hover:text-turquoise">
            <Phone className="size-5 shrink-0 text-turquoise" aria-hidden="true" />
            {event.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
