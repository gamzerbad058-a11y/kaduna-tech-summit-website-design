import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { getTracks } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Summit Tracks',
  description: 'Ten themes across the digital economy at Kaduna Tech Summit 2027.',
  alternates: { canonical: '/tracks' },
}

export default async function TracksPage() {
  const tracks = await getTracks()
  return (
    <>
      <PageHero
        eyebrow="Programme"
        title="Summit Tracks"
        intro="Ten themes that shape the programme, from artificial intelligence and fintech to agriculture and digital policy."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          {tracks.map((t) => (
            <li key={t.id} id={t.slug} className="flex scroll-mt-24 flex-col gap-3 bg-card p-8">
              <h2 className="text-xl font-bold text-balance">{t.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{t.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 leading-relaxed text-muted-foreground">
          Have expertise in one of these areas?{' '}
          <Link href="/become-a-speaker" className="font-semibold text-primary underline underline-offset-4">
            Apply to speak
          </Link>
          .
        </p>
      </section>
    </>
  )
}
