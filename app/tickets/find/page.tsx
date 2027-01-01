import type { Metadata } from 'next'
import { FindTicketForm } from '@/components/forms/find-ticket-form'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'Find my ticket',
  description: 'Retrieve your Kaduna Tech Summit ticket using your email address and registration reference.',
  robots: { index: false },
}

export default function FindTicketPage() {
  return (
    <>
      <PageHero
        eyebrow="Registration"
        title="Find my ticket"
        intro="Enter the email address you registered with and your reference, which starts with KTS27."
      />
      <section className="mx-auto max-w-xl px-4 py-16 md:py-24">
        <div className="rounded-lg border border-border bg-card p-6 md:p-8">
          <FindTicketForm />
        </div>
      </section>
    </>
  )
}
