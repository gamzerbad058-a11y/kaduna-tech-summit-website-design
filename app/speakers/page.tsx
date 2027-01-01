import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { EmptyState, PageHero } from '@/components/site/page-hero'
import { getSpeakers } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Speakers',
  description: 'Founders, investors, engineers and policymakers speaking at Kaduna Tech Summit 2027.',
  alternates: { canonical: '/speakers' },
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()

export default async function SpeakersPage() {
  const speakers = await getSpeakers()

  return (
    <>
      <PageHero
        eyebrow="Programme"
        title="Speakers"
        intro="Voices from technology, business, investment and government shaping the conversation at KTS2027."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        {speakers.length === 0 ? (
          <EmptyState
            title="Speakers will be announced soon"
            body="The programme team is confirming speakers now. Subscribe to updates to hear first, or apply to speak."
          >
            <Link href="/become-a-speaker" className="font-semibold text-primary underline underline-offset-4">
              Apply to speak
            </Link>
          </EmptyState>
        ) : (
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {speakers.map((s) => (
              <li key={s.id}>
                <Link href={`/speakers/${s.slug}`} className="group flex flex-col gap-4">
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary">
                    {s.photo_url ? (
                      <Image
                        src={s.photo_url}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-5xl font-extrabold text-primary/40">
                        {initials(s.full_name)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-bold group-hover:text-primary">{s.full_name}</h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {[s.job_title, s.organisation].filter(Boolean).join(', ')}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
