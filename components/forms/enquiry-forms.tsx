'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { submitContact, submitSponsorship, subscribeNewsletter } from '@/app/actions/enquiries'
import { BUDGET_RANGES, CONTACT_TOPICS, SPONSOR_INTERESTS } from '@/lib/enquiry-options'
import { idle } from '@/lib/form-state'
import { cn } from '@/lib/utils'
import { CheckboxField, FormMessage, Honeypot, SelectField, SubmitButton, TextAreaField, TextField } from './fields'

export function ContactForm() {
  const [state, action] = useActionState(submitContact, idle)
  const e = state.fieldErrors ?? {}
  if (state.status === 'success') return <FormMessage state={state} />

  return (
    <form action={action} className="relative grid gap-5 sm:grid-cols-2" noValidate>
      <Honeypot />
      <div className="sm:col-span-2">
        <FormMessage state={state} />
      </div>
      <TextField name="full_name" label="Full name" required autoComplete="name" maxLength={120} error={e.full_name} />
      <TextField name="email" type="email" label="Email address" required autoComplete="email" error={e.email} />
      <TextField name="phone" type="tel" label="Phone number" autoComplete="tel" maxLength={20} error={e.phone} />
      <SelectField name="topic" label="Topic" required options={[...CONTACT_TOPICS]} error={e.topic} />
      <TextAreaField name="message" label="Message" required maxLength={3000} error={e.message} className="sm:col-span-2" />
      <SubmitButton className="justify-self-start">Send message</SubmitButton>
    </form>
  )
}

export function SponsorshipForm({ tiers }: { tiers: string[] }) {
  const [state, action] = useActionState(submitSponsorship, idle)
  const e = state.fieldErrors ?? {}
  if (state.status === 'success') return <FormMessage state={state} />

  return (
    <form action={action} className="relative grid gap-5 sm:grid-cols-2" noValidate>
      <Honeypot />
      <div className="sm:col-span-2">
        <FormMessage state={state} />
      </div>
      <TextField name="organisation" label="Organisation" required autoComplete="organization" maxLength={160} error={e.organisation} />
      <TextField name="website" type="url" label="Website" maxLength={300} error={e.website} />
      <TextField name="industry" label="Industry" maxLength={100} error={e.industry} />
      <TextField name="contact_name" label="Contact name" required autoComplete="name" maxLength={120} error={e.contact_name} />
      <TextField name="job_title" label="Job title" autoComplete="organization-title" maxLength={120} error={e.job_title} />
      <TextField name="email" type="email" label="Email address" required autoComplete="email" error={e.email} />
      <TextField name="phone" type="tel" label="Phone number" required autoComplete="tel" maxLength={20} error={e.phone} />
      <SelectField name="interest" label="Interested in" required options={[...SPONSOR_INTERESTS]} error={e.interest} />
      <SelectField name="preferred_tier" label="Preferred level" options={[...tiers, 'Not sure yet']} error={e.preferred_tier} />
      <SelectField name="budget_range" label="Budget range" options={[...BUDGET_RANGES]} error={e.budget_range} />
      <TextAreaField name="message" label="Anything else we should know?" maxLength={3000} error={e.message} className="sm:col-span-2" />
      <SubmitButton className="justify-self-start">Send enquiry</SubmitButton>
    </form>
  )
}

export function NewsletterForm({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [state, action] = useActionState(subscribeNewsletter, idle)
  const e = state.fieldErrors ?? {}
  const dark = tone === 'dark'

  if (state.status === 'success') {
    return (
      <p role="status" className={cn('font-semibold', dark ? 'text-turquoise' : 'text-primary')}>
        {state.message}
      </p>
    )
  }

  return (
    <form action={action} className="relative flex w-full flex-col gap-4" noValidate>
      <Honeypot />
      {state.status === 'error' && !state.fieldErrors && (
        <p role="alert" className={cn('text-sm font-medium', dark ? 'text-highlight' : 'text-destructive')}>
          {state.message}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={e.email ? true : undefined}
          aria-describedby={e.email ? 'newsletter-email-error' : undefined}
          className={cn(
            'h-12 w-full rounded-md border px-4 text-base outline-none focus-visible:ring-3',
            dark
              ? 'border-summit-foreground/30 bg-midnight/40 text-summit-foreground placeholder:text-summit-foreground/50 focus-visible:ring-turquoise/50'
              : 'border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring/30',
          )}
        />
        <SubmitButton className={cn('shrink-0', dark && 'bg-highlight text-highlight-foreground hover:bg-highlight/90')}>
          Subscribe
        </SubmitButton>
      </div>
      {e.email && (
        <p id="newsletter-email-error" className={cn('text-sm font-medium', dark ? 'text-highlight' : 'text-destructive')}>
          {e.email}
        </p>
      )}
      <div className={cn(dark && 'text-summit-foreground/80')}>
        <CheckboxField name="consent" required error={e.consent}>
          Send me summit updates by email. I can unsubscribe at any time. See the{' '}
          <Link href="/privacy" className="font-semibold underline underline-offset-4">
            privacy policy
          </Link>
          .
        </CheckboxField>
      </div>
    </form>
  )
}
