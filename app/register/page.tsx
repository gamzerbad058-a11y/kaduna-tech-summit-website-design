import type { Metadata } from 'next'
import Link from 'next/link'
import { RegistrationForm } from '@/components/forms/registration-form'
import { EmptyState, PageHero } from '@/components/site/page-hero'
import { getEdition, getTicketTypes, isRegistrationOpen } from '@/lib/data'
import { formatDate, formatTime } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Register',
  description: 'Register to attend Kaduna Tech Summit 2027 and receive your QR ticket instantly.',
  alternates: { canonical: '/register' },
}

export default async function RegisterPage() {
  const [edition, tickets] = await Promise.all([getEdition(), getTicketTypes()])
  const open = isRegistrationOpen(edition) && tickets.length > 0

  return (
    <>
      <PageHero
        eyebrow="Registration"
        title={`Register for ${edition.short_name}`}
        intro={`${formatDate(edition.starts_at)}, from ${formatTime(edition.starts_at)} WAT in ${edition.city}. Complete the form to receive your reference and QR ticket straight away.`}
      />
      <section className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-16 md:px-6 md:py-24">
        <p className="text-sm text-muted-foreground">
          Already registered?{' '}
          <Link href="/tickets/find" className="font-semibold text-primary underline underline-offset-4">
            Find my ticket
          </Link>
        </p>
        <div className="rounded-lg border border-border bg-card p-6 md:p-10">
          {open ? (
            <RegistrationForm tickets={tickets} />
          ) : (
            <EmptyState
              title="Registration is not open right now"
              body="Subscribe to summit updates and we will let you know as soon as registration opens."
            >
              <Link href="/#newsletter" className="font-semibold text-primary underline underline-offset-4">
                Get summit updates
              </Link>
            </EmptyState>
          )}
        </div>
      </section>
    </>
  )
}
