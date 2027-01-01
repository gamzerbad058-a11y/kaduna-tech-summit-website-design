import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'
import { ContactForm } from '@/components/forms/enquiry-forms'
import { PageHero } from '@/components/site/page-hero'
import { getSettings } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the Kaduna Tech Summit team.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage() {
  const settings = await getSettings()
  const contact = (settings.contact ?? {}) as { email?: string; phone?: string }

  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" intro="Questions about attending, partnering, speaking or media? The summit team is here to help." />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_2fr]">
        <aside className="flex flex-col gap-6">
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 font-semibold hover:text-primary">
              <Mail className="size-5 text-primary" aria-hidden="true" />
              {contact.email}
            </a>
          )}
          {contact.phone && (
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 font-semibold hover:text-primary">
              <Phone className="size-5 text-primary" aria-hidden="true" />
              {contact.phone}
            </a>
          )}
        </aside>
        <div className="rounded-lg border border-border bg-card p-6 md:p-10">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
