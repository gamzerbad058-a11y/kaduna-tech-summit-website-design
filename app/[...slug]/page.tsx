import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Eyebrow, SummitArc } from '@/components/site/brand-motifs'
import { placeholderPages } from '@/lib/site'

type Props = { params: Promise<{ slug: string[] }> }

const builtRoutes = new Set([
  'agenda', 'speakers', 'tracks', 'become-a-speaker', 'volunteer', 'startup-pitch', 'community-partners',
  'sponsorship', 'exhibition', 'partners', 'news', 'media-accreditation', 'faqs', 'register', 'contact',
])

export function generateStaticParams() {
  return Object.keys(placeholderPages)
    .filter((key) => !builtRoutes.has(key))
    .map((key) => ({ slug: key.split('/') }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = placeholderPages[slug.join('/')]
  if (!page) return {}
  return { title: page.title, description: page.body, alternates: { canonical: `/${slug.join('/')}` } }
}

export default async function InnerPage({ params }: Props) {
  const { slug } = await params
  const page = placeholderPages[slug.join('/')]
  if (!page) notFound()

  return (
    <>
      <section className="relative isolate overflow-hidden bg-summit text-summit-foreground">
        <SummitArc className="absolute inset-0 -z-10 h-full w-full text-turquoise/60" />
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-20 md:px-6 md:py-28">
          <Eyebrow className="text-turquoise">{page.eyebrow}</Eyebrow>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">{page.title}</h1>
        </div>
      </section>
      <section className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-16 md:px-6 md:py-24">
        <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{page.body}</p>
        <Link href="/" className="font-semibold text-primary underline-offset-4 hover:underline">
          Back to the homepage
        </Link>
      </section>
    </>
  )
}
