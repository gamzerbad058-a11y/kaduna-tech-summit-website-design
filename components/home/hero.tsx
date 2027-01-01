import Link from 'next/link'
import { ArrowRight, CalendarPlus, CalendarDays, Clock, MapPin } from 'lucide-react'
import { Countdown } from './countdown'
import { PixelCluster, SummitArc } from '@/components/site/brand-motifs'
import { event } from '@/lib/site'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-summit text-summit-foreground">
      <SummitArc className="absolute inset-x-0 top-10 -z-10 h-[70%] w-full text-turquoise/80 md:top-0" />
      <SummitArc className="absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full rotate-180 text-primary" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-14 pb-16 md:px-6 md:pt-20 md:pb-24 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div className="flex flex-col gap-7">
          <p className="animate-rise inline-flex w-max items-center gap-2 rounded-full bg-midnight/50 px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-turquoise uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-turquoise" />
            {event.abbreviation} · {event.shortDate}
          </p>

          <h1
            id="hero-title"
            className="animate-rise text-5xl leading-[0.95] font-extrabold tracking-tight text-balance [animation-delay:80ms] sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            See you in <span className="text-turquoise">Kaduna.</span>
          </h1>

          <div className="animate-rise flex max-w-xl flex-col gap-3 [animation-delay:160ms]">
            <p className="text-xl font-semibold text-pretty sm:text-2xl">{event.tagline}</p>
            <p className="leading-relaxed text-pretty text-summit-foreground/80">{event.description}</p>
          </div>

          <div className="animate-rise flex flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:flex-wrap">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-highlight px-6 text-base font-bold text-highlight-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-highlight/40 focus-visible:outline-none"
            >
              Register Now
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/sponsorship"
              className="inline-flex h-12 items-center justify-center rounded-md border border-summit-foreground/40 px-6 text-base font-semibold transition-colors hover:bg-summit-foreground hover:text-summit focus-visible:ring-4 focus-visible:ring-turquoise/50 focus-visible:outline-none"
            >
              Become a Sponsor
            </Link>
            <a
              href="/api/calendar"
              className="inline-flex h-12 items-center justify-center gap-2 px-2 text-sm font-semibold text-turquoise underline-offset-4 hover:underline"
            >
              <CalendarPlus className="size-4" aria-hidden="true" />
              Add to calendar
            </a>
          </div>
        </div>

        <div className="animate-rise relative flex flex-col gap-5 rounded-lg border border-summit-foreground/15 bg-cobalt/40 p-5 backdrop-blur-sm [animation-delay:320ms] sm:p-6">
          <PixelCluster className="absolute -top-6 right-6" />
          <p className="text-sm font-semibold tracking-wide">Countdown to opening</p>
          <Countdown target={event.startsAt} />
          <ul className="flex flex-col gap-3 border-t border-summit-foreground/15 pt-5 text-sm">
            <li className="flex items-center gap-3">
              <CalendarDays className="size-5 shrink-0 text-turquoise" aria-hidden="true" />
              {event.dateLabel}
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-5 shrink-0 text-turquoise" aria-hidden="true" />
              Doors open {event.timeLabel}
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-5 shrink-0 text-turquoise" aria-hidden="true" />
              {event.location} — venue announcement coming soon
            </li>
          </ul>
          <p className="rounded-md bg-highlight px-3 py-2 text-center text-sm font-bold text-highlight-foreground">
            Registration details coming soon
          </p>
        </div>
      </div>
    </section>
  )
}
