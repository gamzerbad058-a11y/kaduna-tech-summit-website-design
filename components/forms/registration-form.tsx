'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { Loader2 } from 'lucide-react'
import { registerAttendee } from '@/app/actions/registration'
import { states } from '@/lib/applications'
import type { TicketType } from '@/lib/data'
import { CATEGORIES, GENDERS, HEARD_FROM, INTERESTS } from '@/lib/registration-options'
import { cn } from '@/lib/utils'
import { CheckboxField, FormMessage, SelectField, TextAreaField, TextField } from './fields'

export function RegistrationForm({ tickets }: { tickets: TicketType[] }) {
  const router = useRouter()
  const [ticketId, setTicketId] = useState(tickets[0]?.id ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [message, setMessage] = useState<string>()
  const [pending, startTransition] = useTransition()

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fd = new FormData(event.currentTarget)
    const get = (k: string) => (fd.get(k) as string | null) ?? undefined

    startTransition(async () => {
      const result = await registerAttendee({
        ticket_type_id: ticketId,
        full_name: get('full_name') ?? '',
        email: get('email') ?? '',
        phone: get('phone') ?? '',
        gender: get('gender') as never,
        state: get('state') ?? '',
        country: get('country') ?? '',
        organisation: get('organisation'),
        job_title: get('job_title'),
        participant_category: get('participant_category') as never,
        interests: fd.getAll('interests') as never,
        heard_from: get('heard_from') as never,
        accessibility_needs: get('accessibility_needs'),
        marketing_consent: fd.get('marketing_consent') === 'on',
        terms: (fd.get('terms') === 'on') as true,
        company_website: get('company_website'),
      })
      if (result.ok) {
        router.push(`/tickets/${result.token}`)
        return
      }
      setErrors(result.fieldErrors ?? {})
      setMessage(result.message)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const e = errors

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-10" noValidate>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      {message && <FormMessage state={{ status: 'error', message }} />}

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-lg font-bold">1. Choose your ticket</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {tickets.map((t) => (
            <label
              key={t.id}
              className={cn(
                'flex cursor-pointer flex-col gap-2 rounded-lg border-2 p-5 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/40',
                ticketId === t.id ? 'border-primary bg-secondary' : 'border-border hover:border-primary/50',
              )}
            >
              <input
                type="radio"
                name="ticket"
                value={t.id}
                checked={ticketId === t.id}
                onChange={() => setTicketId(t.id)}
                className="sr-only"
              />
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-lg font-bold">{t.name}</span>
                <span className="font-mono font-bold text-primary">
                  {t.is_paid ? `₦${(t.price_kobo / 100).toLocaleString('en-NG')}` : 'Free'}
                </span>
              </span>
              {t.description && <span className="text-sm leading-relaxed text-muted-foreground">{t.description}</span>}
              {t.requires_approval && <span className="text-xs font-semibold text-muted-foreground">Subject to approval</span>}
            </label>
          ))}
        </div>
        {e.ticket_type_id && <p className="text-sm font-medium text-destructive">{e.ticket_type_id}</p>}
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-bold">2. Your details</legend>
        <TextField name="full_name" label="Full name" required autoComplete="name" maxLength={120} error={e.full_name} />
        <TextField name="email" type="email" label="Email address" required autoComplete="email" error={e.email} />
        <TextField name="phone" type="tel" label="Phone number" required autoComplete="tel" maxLength={20} error={e.phone} />
        <SelectField name="gender" label="Gender" options={[...GENDERS]} error={e.gender} />
        <SelectField name="state" label="State of residence" required options={states} error={e.state} />
        <TextField name="country" label="Country" required autoComplete="country-name" defaultValue="Nigeria" maxLength={80} error={e.country} />
        <TextField name="organisation" label="Organisation" autoComplete="organization" maxLength={160} error={e.organisation} />
        <TextField name="job_title" label="Job title" autoComplete="organization-title" maxLength={120} error={e.job_title} />
        <SelectField
          name="participant_category"
          label="Which best describes you?"
          required
          options={[...CATEGORIES]}
          error={e.participant_category}
          className="sm:col-span-2"
        />
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-lg font-bold">
          3. Areas of interest <span className="font-normal text-muted-foreground">(optional)</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {INTERESTS.map((i) => (
            <label key={i} className="flex items-center gap-3 text-sm">
              <input type="checkbox" name="interests" value={i} className="size-4 accent-primary" />
              {i}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-bold">4. A little more</legend>
        <SelectField name="heard_from" label="How did you hear about the summit?" options={[...HEARD_FROM]} error={e.heard_from} />
        <TextAreaField
          name="accessibility_needs"
          label="Accessibility requirements"
          maxLength={500}
          hint="Let us know anything that would help you take part fully."
          error={e.accessibility_needs}
          className="sm:col-span-2"
        />
      </fieldset>

      <div className="flex flex-col gap-4">
        <CheckboxField name="terms" required error={e.terms}>
          I accept the{' '}
          <Link href="/terms" className="font-semibold text-primary underline underline-offset-4">
            terms
          </Link>{' '}
          and{' '}
          <Link href="/code-of-conduct" className="font-semibold text-primary underline underline-offset-4">
            code of conduct
          </Link>
          , and agree to my data being processed as described in the{' '}
          <Link href="/privacy" className="font-semibold text-primary underline underline-offset-4">
            privacy policy
          </Link>
          .
        </CheckboxField>
        <CheckboxField name="marketing_consent">Send me occasional updates about the summit.</CheckboxField>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center gap-2 self-start rounded-md bg-summit px-8 font-bold text-summit-foreground transition-colors hover:bg-cobalt focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-70"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {pending ? 'Registering' : 'Complete registration'}
      </button>
    </form>
  )
}
