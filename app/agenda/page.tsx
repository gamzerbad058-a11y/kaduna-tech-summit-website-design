import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState, PageHero } from '@/components/site/page-hero'
import { getEdition, getSessions } from '@/lib/data'
import { formatDate, formatTime, humanize } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Summit Agenda',
  description: 'The full Kaduna Tech Summit 2027 programme, session by session.',
  alternates: { canonical: '/agenda' },
}

export default async function AgendaPage() {
  const [edition, sessions] = await Promise.all([getEdition(), getSessions()])

  return (
    <>
      <PageHero eyebrow="Programme" title="Summit Agenda" intro={`${formatDate(edition.starts_at)}. All times are West Africa Time.`} />
      <section className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-24">
        {sessions.length === 0 ? (
          <EmptyState
            title="The agenda is being finalised"
            body="Keynotes, panels, workshops and the startup pitch will be published here once confirmed. Register now to secure your place."
          >
            <Link href="/register" className="font-semibold text-primary underline underline-offset-4">
              Register to attend
            </Link>
          </EmptyState>
        ) : (
          <ol className="flex flex-col divide-y divide-border border-y border-border">
            {sessions.map((s) => {
              const speakers = s.session_speakers.map((ss) => ss.speaker).filter((sp) => sp !== null)
              return (
                <li key={s.id} className="grid gap-3 py-6 md:grid-cols-[10rem_1fr] md:gap-8">
                  <p className="font-mono text-sm font-semibold text-muted-foreground">
                    <time dateTime={s.starts_at}>{formatTime(s.starts_at)}</time>
                    {' – '}
                    <time dateTime={s.ends_at}>{formatTime(s.ends_at)}</time>
                  </p>
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap gap-2 text-xs font-bold tracking-wide uppercase">
                      <span className="rounded bg-secondary px-2 py-1 text-secondary-foreground">{humanize(s.session_type)}</span>
                      {s.stage && <span className="rounded bg-muted px-2 py-1 text-muted-foreground">{s.stage.name}</span>}
                      {s.track && <span className="rounded bg-muted px-2 py-1 text-muted-foreground">{s.track.title}</span>}
                    </div>
                    <h2 className="text-xl font-bold text-balance">{s.title}</h2>
                    {s.description && <p className="leading-relaxed text-muted-foreground">{s.description}</p>}
                    {speakers.length > 0 && (
                      <p className="text-sm">
                        {speakers.map((sp, i) => (
                          <span key={sp.slug}>
                            {i > 0 && ', '}
                            <Link href={`/speakers/${sp.slug}`} className="font-semibold text-primary hover:underline">
                              {sp.full_name}
                            </Link>
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </section>
    </>
  )
}
