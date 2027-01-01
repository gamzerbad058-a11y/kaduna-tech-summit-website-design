import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { SponsorshipForm } from '@/components/forms/enquiry-forms'
import { PageHero } from '@/components/site/page-hero'
import { getEdition, getSponsorTiers } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Become a Sponsor',
  description: 'Sponsorship and partnership opportunities at Kaduna Tech Summit 2027.',
  alternates: { canonical: '/sponsorship' },
}

const reasons = [
  'Reach around a thousand technology professionals, founders, investors and decision makers.',
  'Position your brand within one of Nigeria’s fastest-growing regional ecosystems.',
  'Recruit talent, launch products and build relationships with government and institutions.',
  'Packages can be tailored to your objectives, from stage presence to exhibition space.',
]

export default async function SponsorshipPage() {
  const [edition, tiers] = await Promise.all([getEdition(), getSponsorTiers()])
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Become a Sponsor"
        intro={`Put your organisation at the centre of ${edition.short_name}. Tell us about your goals and the partnerships team will share available opportunities.`}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_2fr]">
        <aside className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold">Why sponsor</h2>
            <ul className="flex flex-col gap-4">
              {reasons.map((r) => (
                <li key={r} className="flex gap-3 leading-relaxed text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold">Partnership levels</h2>
            <ul className="flex flex-wrap gap-2">
              {tiers.map((t) => (
                <li key={t.slug} className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="rounded-lg border border-border bg-card p-6 md:p-10">
          <h2 className="mb-6 text-2xl font-bold">Sponsorship enquiry</h2>
          <SponsorshipForm tiers={tiers.map((t) => t.name)} />
        </div>
      </section>
    </>
  )
}
