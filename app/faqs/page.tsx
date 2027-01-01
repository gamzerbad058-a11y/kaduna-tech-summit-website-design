import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { getFaqs } from '@/lib/data'
import { humanize } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about attending Kaduna Tech Summit 2027.',
  alternates: { canonical: '/faqs' },
}

export default async function FaqsPage() {
  const faqs = await getFaqs()
  const groups = Map.groupBy(faqs, (f) => f.category)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <PageHero eyebrow="Plan your visit" title="Frequently Asked Questions" intro="Answers to the questions we hear most often." />
      <section className="mx-auto flex max-w-3xl flex-col gap-12 px-4 py-16 md:px-6 md:py-24">
        {[...groups].map(([category, items]) => (
          <div key={category} className="flex flex-col gap-4">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase">{humanize(category)}</h2>
            <div className="flex flex-col divide-y divide-border border-y border-border">
              {items.map((f) => (
                <details key={f.id} className="group py-5">
                  <summary className="cursor-pointer list-none text-lg font-semibold marker:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {f.question}
                      <span aria-hidden="true" className="text-primary transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <p className="leading-relaxed text-muted-foreground">
          Still have a question?{' '}
          <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">
            Contact the summit team
          </Link>
          .
        </p>
      </section>
    </>
  )
}
