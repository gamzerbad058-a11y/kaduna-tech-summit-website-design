import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getSessions, getSpeaker } from '@/lib/data'
import { formatTime, paragraphs } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const speaker = await getSpeaker((await params).slug)
  if (!speaker) return {}
  return {
    title: speaker.full_name,
    description: [speaker.job_title, speaker.organisation].filter(Boolean).join(', ') || undefined,
    alternates: { canonical: `/speakers/${speaker.slug}` },
  }
}

export default async function SpeakerPage({ params }: Props) {
  const { slug } = await params
  const [speaker, sessions] = await Promise.all([getSpeaker(slug), getSessions()])
  if (!speaker) notFound()
  const theirs = sessions.filter((s) => s.session_speakers.some((ss) => ss.speaker?.slug === slug))
  const links = [
    { label: 'LinkedIn', href: speaker.linkedin_url },
    { label: 'X', href: speaker.x_url },
    { label: 'Website', href: speaker.website_url },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href))

  return (
    <article className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 md:px-6 md:py-20">
      <Link href="/speakers" className="inline-flex items-center gap-2 self-start font-semibold text-primary hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All speakers
      </Link>
      <div className="grid gap-10 md:grid-cols-[2fr_3fr]">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary">
          {speaker.photo_url && (
            <Image src={speaker.photo_url} alt={speaker.full_name} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" priority />
          )}
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-balance">{speaker.full_name}</h1>
            <p className="text-lg text-muted-foreground">{[speaker.job_title, speaker.organisation].filter(Boolean).join(', ')}</p>
          </div>
          {paragraphs(speaker.bio).map((p) => (
            <p key={p.slice(0, 24)} className="leading-relaxed">
              {p}
            </p>
          ))}
          {links.length > 0 && (
            <ul className="flex flex-wrap gap-4">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {theirs.length > 0 && (
            <section className="flex flex-col gap-3 border-t border-border pt-6">
              <h2 className="text-xl font-bold">Sessions</h2>
              <ul className="flex flex-col gap-3">
                {theirs.map((s) => (
                  <li key={s.id} className="flex flex-col gap-1">
                    <span className="font-mono text-sm text-muted-foreground">
                      {formatTime(s.starts_at)}
                      {s.stage ? ` · ${s.stage.name}` : ''}
                    </span>
                    <span className="font-semibold">{s.title}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </article>
  )
}
