import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Eyebrow } from '@/components/site/brand-motifs'
import { faqs } from '@/lib/site'

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col gap-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Questions, answered.
          </h2>
        </div>
        <Accordion className="border-t border-border">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-b border-border">
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline md:text-lg">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
