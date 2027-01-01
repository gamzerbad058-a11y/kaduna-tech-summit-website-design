import { Faq } from '@/components/home/faq'
import { Tracks } from '@/components/home/tracks'
import { event } from '@/lib/site'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Eyebrow, SummitArc } from '@/components/site/brand-motifs'
import { pages } from '@/lib/site'

type Props = { params: Promise<{ slug: string[] }> }

export function generateStaticParams() {
  return Object.keys(pages).map((key) => ({ slug: key.split('/') }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = pages[slug.join('/')]
  if (!Object.hasOwn(pages, slug.join('/'))) return {}
  return { title: page.title, description: page.body, alternates: { canonical: `/${slug.join('/')}` } }
}

export default async function InnerPage({ params }: Props) {
  const { slug } = await params
  const page = pages[slug.join('/')]
  if (!Object.hasOwn(pages, slug.join('/'))) notFound()


  const key = slug.join('/')
  const subject = key === 'register' ? 'Please notify me when KTS 2027 registration opens' : key === 'sponsorship' ? 'Request the KTS sponsorship deck' : 'KTS enquiry – ' + page.title
  const calendar = ['agenda','register','venue','news'].includes(key)
  return <>
    <section className="relative isolate overflow-hidden bg-summit text-white">
      <SummitArc className="absolute inset-0 -z-10 h-full w-full text-turquoise/30"/>
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <Eyebrow className="text-turquoise">{page.eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">{page.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/90">{page.body}</p>
      </div>
    </section>
    {key === 'faqs' && <Faq/>}
    {key === 'tracks' && <Tracks/>}
    <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[1.8fr_1fr] lg:py-20">
      <div className="space-y-9">
        {['gallery','media-kit'].includes(key) && <figure className="bg-secondary p-8">
          <img className="mx-auto h-36 w-full object-contain" src="/brand/kts-logo.svg" alt="Kaduna Tech Summit 2027 logo"/>
          <figcaption className="mt-4 text-center"><a className="font-semibold text-summit underline" href="/brand/kts-logo.svg" download>Download the edition logo (SVG)</a></figcaption>
        </figure>}
        {page.sections.map(([heading,copy])=><section key={heading}>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2>
          <p className="mt-3 leading-8 text-midnight/80">{copy}</p>
        </section>)}
        {key==='cookies' && <a className="block text-summit underline" href="https://vercel.com/docs/analytics">Read Vercel’s analytics documentation</a>}
        {calendar && <a className="inline-block rounded-full bg-summit px-6 py-4 font-semibold text-white" href="/api/calendar">Add 25 September to calendar ↓</a>}
      </div>
      <aside className="self-start border-t-4 border-turquoise bg-secondary p-6 md:p-8">
        <h2 className="text-xl font-bold">{key==='register'?'Request an update':key==='sponsorship'?'Request the deck':'Contact the team'}</h2>
        <a href={'mailto:'+event.email+'?subject='+encodeURIComponent(subject)} className="mt-4 flex items-center justify-between gap-2 break-all text-sm font-medium text-summit underline">{event.email}<ArrowUpRight className="shrink-0" size={16}/></a>
        <a className="mt-3 block" href={event.phoneHref}>{event.phone}</a>
        <h2 className="mt-9 mb-3 font-mono text-xs tracking-wider uppercase">Explore further</h2>
        {page.related.map(path=><Link className="flex items-center justify-between gap-2 border-t border-midnight/20 py-4 font-semibold hover:text-summit" key={path} href={'/'+path}>{pages[path]?.title ?? '2027 Edition'}<ArrowUpRight size={18}/></Link>)}
      </aside>
    </div>
  </>
}
