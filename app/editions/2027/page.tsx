import { Hero } from '@/components/home/hero'
import { Overview } from '@/components/home/overview'
import { Tracks } from '@/components/home/tracks'
import { ProgrammeStatus } from '@/components/home/programme-status'
import { FeatureSplit } from '@/components/home/feature-split'
import { Sponsorship } from '@/components/home/sponsorship'
import { Faq } from '@/components/home/faq'
import { FinalCta } from '@/components/home/final-cta'
import { event } from '@/lib/site'

export const metadata = { title: '2027 Edition', alternates: { canonical: '/editions/2027' } }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: `${event.name} ${event.edition}`,
  description: event.description,
  startDate: event.startsAt,
  endDate: event.endsAt,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'Kaduna, Nigeria',
    address: { '@type': 'PostalAddress', addressLocality: 'Kaduna', addressCountry: 'NG' },
  },
  organizer: { '@type': 'Organization', name: event.organiser, email: event.email },
  url: event.url + "/editions/2027",
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Overview />
      <Tracks />
      <ProgrammeStatus />
      <FeatureSplit
        id="startup-title"
        eyebrow="Startup pitch"
        title="Pitch your startup to investors and partners."
        body="Early-stage founders will have the chance to present to investors, corporate partners and the wider ecosystem. Applications open soon."
        image={{ src: '/images/startup-founders.png', alt: 'Two Nigerian founders demonstrating a mobile app to a small group in a co-working space' }}
        cta={{ label: 'Startup pitch details', href: '/startup-pitch' }}
      />
      <Sponsorship />
      <FeatureSplit
        id="kaduna-title"
        eyebrow="Discover Kaduna"
        title="A city with history, ambition and momentum."
        body="Kaduna sits at the crossroads of Northern Nigeria — a centre of commerce, education and government. Venue, travel and accommodation guidance will be published soon."
        image={{ src: '/images/discover-kaduna.png', alt: 'A northern Nigerian street at golden hour with modern buildings beside traditional Hausa architecture' }}
        cta={{ label: 'Plan your visit', href: '/venue' }}
        reverse
      />
      <Faq />
      <FinalCta />
    </>
  )
}
