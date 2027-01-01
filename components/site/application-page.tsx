import type { Metadata } from 'next'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { ApplicationForm } from '@/components/forms/application-form'
import { EmptyState, PageHero } from '@/components/site/page-hero'
import { applications } from '@/lib/applications'
import { getApplicationWindows, getTracks, isWindowOpen, type ApplicationType } from '@/lib/data'

export function applicationMetadata(type: ApplicationType): Metadata {
  const c = applications[type]
  return { title: c.title, description: c.intro, alternates: { canonical: c.path } }
}

export async function ApplicationPage({ type }: { type: ApplicationType }) {
  const config = applications[type]
  const [windows, tracks] = await Promise.all([getApplicationWindows(), getTracks()])
  const open = isWindowOpen(windows.find((w) => w.type === type))

  return (
    <>
      <PageHero eyebrow={config.eyebrow} title={config.title} intro={config.intro} />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_2fr]">
        <aside className="flex flex-col gap-6">
          <h2 className="text-xl font-bold">Before you apply</h2>
          <ul className="flex flex-col gap-4">
            {config.points.map((p) => (
              <li key={p} className="flex gap-3 leading-relaxed text-muted-foreground">
                <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Questions?{' '}
            <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">
              Contact the summit team
            </Link>
            .
          </p>
        </aside>
        <div className="rounded-lg border border-border bg-card p-6 md:p-10">
          {open ? (
            <ApplicationForm type={type} trackOptions={tracks.map((t) => t.title)} />
          ) : (
            <EmptyState
              title="Applications are currently closed"
              body="This application window is not open right now. Subscribe to summit updates to hear when it reopens."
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
