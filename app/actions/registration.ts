'use server'

import { redirect } from 'next/navigation'
import { z } from 'zod'
import { states } from '@/lib/applications'
import type { FormState } from '@/lib/form-state'
import { adminDb } from '@/lib/supabase/admin'
import { fieldErrors, rateLimit, rateLimited, unexpected } from '@/lib/server-utils'
import { CATEGORIES, GENDERS, HEARD_FROM, INTERESTS } from '@/lib/registration-options'

const schema = z.object({
  ticket_type_id: z.string().uuid('Choose a ticket.'),
  full_name: z.string().trim().min(2, 'Enter your full name.').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email address.').max(200),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{7,20}$/, 'Enter a valid phone number.'),
  gender: z.enum(GENDERS).optional(),
  state: z.enum(states as [string, ...string[]], { message: 'Choose your state.' }),
  country: z.string().trim().min(2, 'Enter your country.').max(80),
  organisation: z.string().trim().max(160).optional(),
  job_title: z.string().trim().max(120).optional(),
  participant_category: z.enum(CATEGORIES, { message: 'Choose the option that best describes you.' }),
  interests: z.array(z.enum(INTERESTS)).max(INTERESTS.length).default([]),
  heard_from: z.enum(HEARD_FROM).optional(),
  accessibility_needs: z.string().trim().max(500).optional(),
  marketing_consent: z.boolean().default(false),
  terms: z.literal(true, { message: 'You must accept the terms and code of conduct.' }),
  company_website: z.string().max(0).optional(),
})

export type RegistrationInput = z.input<typeof schema>

export type RegistrationResult =
  | { ok: true; token: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> }

const rpcErrors: Record<string, string> = {
  ticket_unavailable: 'That ticket is no longer available. Please choose another.',
  ticket_requires_payment: 'Paid tickets are not available yet.',
  registration_closed: 'Registration is currently closed.',
  duplicate_registration:
    'This email address is already registered. Use "Find my ticket" with your email and reference to retrieve it.',
}

const blankToUndefined = (input: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(input).map(([k, v]) => [k, typeof v === 'string' && v.trim() === '' ? undefined : v]))

export async function registerAttendee(input: RegistrationInput): Promise<RegistrationResult> {
  const parsed = schema.safeParse(blankToUndefined(input as Record<string, unknown>))
  if (!parsed.success) {
    const state = fieldErrors(parsed.error)
    return { ok: false, message: state.message!, fieldErrors: state.fieldErrors }
  }
  if (!(await rateLimit('register', 5, 15))) return { ok: false, message: rateLimited.message! }

  const d = parsed.data
  const { data, error } = await adminDb().rpc('create_free_registration', {
    p_ticket_type_id: d.ticket_type_id,
    p_full_name: d.full_name,
    p_email: d.email,
    p_phone: d.phone,
    p_gender: d.gender ?? null,
    p_state: d.state,
    p_country: d.country,
    p_organisation: d.organisation ?? null,
    p_job_title: d.job_title ?? null,
    p_participant_category: d.participant_category,
    p_interests: d.interests,
    p_heard_from: d.heard_from ?? null,
    p_accessibility_needs: d.accessibility_needs ?? null,
    p_marketing_consent: d.marketing_consent,
  })

  if (error) {
    const known = Object.keys(rpcErrors).find((k) => error.message.includes(k))
    if (known) return { ok: false, message: rpcErrors[known] }
    if (error.code === '23505') return { ok: false, message: rpcErrors.duplicate_registration }
    console.error('[register]', error.message)
    return { ok: false, message: unexpected.message! }
  }

  const row = Array.isArray(data) ? data[0] : data
  if (!row?.ticket_token) return { ok: false, message: unexpected.message! }
  return { ok: true, token: row.ticket_token as string }
}

export async function retrieveTicket(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = z
    .object({
      email: z.string().trim().toLowerCase().email('Enter a valid email address.'),
      reference: z
        .string()
        .trim()
        .toUpperCase()
        .regex(/^KTS27-[A-F0-9]{8}$/, 'References look like KTS27-1A2B3C4D.'),
    })
    .safeParse({ email: formData.get('email'), reference: formData.get('reference') })
  if (!parsed.success) return fieldErrors(parsed.error)
  if (!(await rateLimit('retrieve-ticket', 10, 15))) return rateLimited

  const { data } = await adminDb()
    .from('registrations')
    .select('ticket_token')
    .eq('reference', parsed.data.reference)
    .eq('email', parsed.data.email)
    .maybeSingle()

  if (!data) {
    return { status: 'error', message: 'We could not find a registration with that email and reference.' }
  }
  redirect(`/tickets/${data.ticket_token}`)
}
