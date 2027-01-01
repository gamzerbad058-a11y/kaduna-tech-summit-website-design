import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { EmptyState, PageHero } from '@/components/site/page-hero'
import { getSponsorships, getSponsorTiers } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Our Partners',
  description: 'Sponsors and partners supporting Kaduna Tech Summit 2027.',
  alternates: { canonical: '/partners' },
}

export default async function PartnersPage() {
  const [tiers, sponsorships] = await Promise.all([getSponsorTiers(), getSponsorships()])
  const grouped = tiers
    .map((t) => ({ tier: t, items: sponsorships.filter((s) => s.tier!.slug === t.slug) }))
    .filter((g) => g.items.length > 0)

  return (
    <>
      <PageHero eyebrow="Partners" title="Our Partners" intro="Organisations supporting KTS2027 and Northern Nigeria's technology ecosystem." />
      <section className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-16 md:px-6 md:py-24">
        {grouped.length === 0 ? (
          <EmptyState
            title="Partners will be announced soon"
            body="Sponsorship and partnership opportunities are open. Position your organisation at the centre of the conversation."
          >
            <Link href="/sponsorship" className="font-semibold text-primary underline underline-offset-4">
              Become a sponsor
            </Link>
          </EmptyState>
        ) : (
          grouped.map(({ tier, items }) => (
            <div key={tier.slug} className="flex flex-col gap-6">
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase">{tier.name}</h2>
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {items.map(({ organisation: o }) => (
                  <li key={o!.name} className="flex aspect-[3/2] items-center justify-center rounded-lg border border-border bg-card p-6">
                    {o!.logo_url ? (
                      <Image src={o!.logo_url} alt={o!.name} width={200} height={100} className="max-h-full w-auto object-contain" />
                    ) : (
                      <span className="text-center font-bold">{o!.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </>
  )
}
