import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getNewsPost } from '@/lib/data'
import { formatShortDate, humanize, paragraphs } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getNewsPost((await params).slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: { type: 'article', images: post.cover_url ? [post.cover_url] : undefined },
  }
}

export default async function NewsPostPage({ params }: Props) {
  const post = await getNewsPost((await params).slug)
  if (!post) notFound()

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-12 md:px-6 md:py-20">
      <Link href="/news" className="inline-flex items-center gap-2 self-start font-semibold text-primary hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All news
      </Link>
      <header className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">
          {humanize(post.category)}
          {post.published_at && ` · ${formatShortDate(post.published_at)}`}
          {post.author_name && ` · ${post.author_name}`}
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-balance md:text-5xl">{post.title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
      </header>
      {post.cover_url && (
        <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
          <Image src={post.cover_url} alt={post.cover_alt ?? ''} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
        </div>
      )}
      <div className="flex flex-col gap-5 text-lg leading-relaxed">
        {paragraphs(post.body).map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>
    </article>
  )
}
