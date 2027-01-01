import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow } from '@/components/site/brand-motifs'
import { cn } from '@/lib/utils'

type FeatureSplitProps = {
  id: string
  eyebrow: string
  title: string
  body: string
  image: { src: string; alt: string }
  cta: { label: string; href: string }
  reverse?: boolean
}

export function FeatureSplit({ id, eyebrow, title, body, image, cta, reverse }: FeatureSplitProps) {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={cn('relative aspect-[4/3] overflow-hidden rounded-lg', reverse && 'lg:order-2')}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-2 w-2/3 bg-gradient-to-r from-cobalt via-primary to-turquoise" />
        </div>
        <div className="flex flex-col gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={id} className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
            {title}
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{body}</p>
          <Link
            href={cta.href}
            className="inline-flex h-12 w-max items-center gap-2 rounded-md bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-cobalt"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
