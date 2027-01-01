import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import QRCode from 'qrcode'
import { CalendarPlus, MapPin } from 'lucide-react'
import { Logo } from '@/components/site/logo'
import { PrintButton } from '@/components/site/print-button'
import { getEdition } from '@/lib/data'
import { formatDate, formatTime } from '@/lib/format'
import { adminDb } from '@/lib/supabase/admin'

export const metadata: Metadata = { title: 'Your ticket', robots: { index: false, follow: false } }

const statusCopy: Record<string, { label: string; body: string }> = {
  confirmed: { label: 'Confirmed', body: 'Show this QR code at the entrance on the day.' },
  awaiting_approval: {
    label: 'Awaiting approval',
    body: 'Your registration has been received and is being reviewed. This page will show as confirmed once approved.',
  },
  waitlisted: {
    label: 'Waitlisted',
    body: 'The event is currently at capacity. You are on the waitlist and we will contact you if a place becomes available.',
  },
  pending_payment: { label: 'Pending payment', body: 'Your place will be confirmed once payment is completed.' },
  cancelled: { label: 'Cancelled', body: 'This registration has been cancelled.' },
}

export default async function TicketPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  if (!/^[a-f0-9]{48,64}$/.test(token)) notFound()

  const [{ data: reg }, edition] = await Promise.all([
    adminDb()
      .from('registrations')
      .select('reference, status, full_name, participant_category, organisation, ticket_type:ticket_types(name)')
      .eq('ticket_token', token)
      .maybeSingle(),
    getEdition(),
  ])
  if (!reg) notFound()

  const status = statusCopy[reg.status] ?? statusCopy.confirmed
  const confirmed = reg.status === 'confirmed'
  const qr = confirmed
    ? await QRCode.toDataURL(`KTS:${token}`, { margin: 1, width: 360, color: { dark: '#0b1f4d', light: '#ffffff' } })
    : null
  const ticketName = (reg.ticket_type as unknown as { name: string } | null)?.name ?? 'Attendee'

  return (
    <section className="bg-muted/50 py-12 md:py-20 print:bg-transparent print:py-0">
      <div className="mx-auto flex max-w-xl flex-col gap-6 px-4">
        <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm print:shadow-none">
          <header className="flex items-center justify-between gap-4 bg-summit px-6 py-5 text-summit-foreground">
            <Logo variant="reverse" className="h-8 w-auto" />
            <span className="rounded-full bg-turquoise/20 px-3 py-1 text-xs font-bold tracking-wide text-turquoise uppercase">
              {status.label}
            </span>
          </header>
          <div className="flex flex-col gap-6 p-6 md:p-8">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-muted-foreground">{ticketName}</p>
              <h1 className="text-3xl font-extrabold text-balance">{reg.full_name}</h1>
              {reg.organisation && <p className="text-muted-foreground">{reg.organisation}</p>}
            </div>

            {qr ? (
              <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border p-6">
                {/* eslint-disable-next-line @next/next/no-img-element -- data URL generated on the server */}
                <img src={qr} alt={`Entry QR code for reference ${reg.reference}`} width={240} height={240} className="size-60" />
                <p className="font-mono text-lg font-bold tracking-wider">{reg.reference}</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2 rounded-lg bg-muted p-6">
                <p className="text-sm text-muted-foreground">Reference</p>
                <p className="font-mono text-lg font-bold tracking-wider">{reg.reference}</p>
              </div>
            )}

            <p className="leading-relaxed text-muted-foreground">{status.body}</p>

            <dl className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted-foreground">Date</dt>
                <dd className="font-semibold">{formatDate(edition.starts_at)}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted-foreground">Time</dt>
                <dd className="font-semibold">From {formatTime(edition.starts_at)} WAT</dd>
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <dt className="text-sm text-muted-foreground">Venue</dt>
                <dd className="flex items-start gap-2 font-semibold">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {edition.venue_confirmed && edition.venue_name
                    ? `${edition.venue_name}, ${edition.city}`
                    : `${edition.city}, ${edition.country}. Venue to be announced.`}
                </dd>
              </div>
            </dl>
          </div>
        </article>

        <div className="flex flex-wrap gap-3 print:hidden">
          <PrintButton />
          <a
            href="/api/calendar"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 font-semibold transition-colors hover:bg-muted"
          >
            <CalendarPlus className="size-4" aria-hidden="true" />
            Add to calendar
          </a>
          <Link href="/" className="inline-flex h-11 items-center px-2 font-semibold text-primary underline-offset-4 hover:underline">
            Back to the homepage
          </Link>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground print:hidden">
          Bookmark this page. Anyone with this link can view your ticket, so do not share it publicly. You can always retrieve it again
          using your email and reference on the{' '}
          <Link href="/tickets/find" className="font-semibold text-primary underline underline-offset-4">
            find my ticket
          </Link>{' '}
          page.
        </p>
      </div>
    </section>
  )
}
