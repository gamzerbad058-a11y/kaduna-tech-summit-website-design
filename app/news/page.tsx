import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { EmptyState, PageHero } from '@/components/site/page-hero'
import { getNews } from '@/lib/data'
import { formatShortDate, humanize } from '@/lib/format'

export const metadata: Metadata = {
  title: 'News and Updates',
  description: 'Announcements and press releases from the Kaduna Tech Summit team.',
  alternates: { canonical: '/news' },
}

export default async function NewsPage() {
  const posts = await getNews()
  return (
    <>
      <PageHero eyebrow="Media" title="News and Updates" intro="Announcements, press releases and stories from the summit team." />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        {posts.length === 0 ? (
          <EmptyState
            title="No announcements yet"
            body="Speaker, partner and venue announcements will be published here. Subscribe to get them in your inbox."
          >
            <Link href="/#newsletter" className="font-semibold text-primary underline underline-offset-4">
              Get summit updates
            </Link>
          </EmptyState>
        ) : (
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/news/${p.slug}`} className="group flex flex-col gap-4">
                  {p.cover_url && (
                    <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                      <Image src={p.cover_url} alt={p.cover_alt ?? ''} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {humanize(p.category)}
                    {p.published_at && ` · ${formatShortDate(p.published_at)}`}
                  </p>
                  <h2 className="text-xl font-bold text-balance group-hover:text-primary">{p.title}</h2>
                  <p className="leading-relaxed text-muted-foreground">{p.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
