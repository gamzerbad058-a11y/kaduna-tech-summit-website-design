'use server'

import { z } from 'zod'
import { getEdition, getSponsorTiers } from '@/lib/data'
import type { FormState } from '@/lib/form-state'
import { adminDb } from '@/lib/supabase/admin'
import { fieldErrors, isBot, makeReference, makeToken, rateLimit, rateLimited, unexpected } from '@/lib/server-utils'
import { BUDGET_RANGES, CONTACT_TOPICS, SPONSOR_INTERESTS } from '@/lib/enquiry-options'

const text = (max: number) => z.string().trim().max(max)
const optional = (max: number) => text(max).optional()
const phone = z.string().trim().regex(/^\+?[0-9\s-]{7,20}$/, 'Enter a valid phone number.')
const email = z.string().trim().toLowerCase().email('Enter a valid email address.').max(200)

function entries(formData: FormData) {
  return Object.fromEntries(
    [...formData.entries()].filter(([, v]) => typeof v === 'string' && v.trim() !== '').map(([k, v]) => [k, v as string]),
  )
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: 'success', message: 'Message sent.' }
  const parsed = z
    .object({
      full_name: text(120).min(2, 'Enter your full name.'),
      email,
      phone: phone.optional(),
      topic: z.enum(CONTACT_TOPICS, { message: 'Choose a topic.' }),
      message: text(3000).min(10, 'Please write a little more detail.'),
    })
    .safeParse(entries(formData))
  if (!parsed.success) return fieldErrors(parsed.error)
  if (!(await rateLimit('contact', 5, 15))) return rateLimited

  const edition = await getEdition()
  const reference = makeReference('MSG')
  const { error } = await adminDb()
    .from('contact_enquiries')
    .insert({ ...parsed.data, edition_id: edition.id, reference })
  if (error) {
    console.error('[contact]', error.message)
    return unexpected
  }
  return { status: 'success', reference, message: 'Thank you. The summit team will get back to you by email.' }
}

export async function submitSponsorship(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: 'success', message: 'Enquiry sent.' }
  const tiers = (await getSponsorTiers()).map((t) => t.name)
  const parsed = z
    .object({
      organisation: text(160).min(2, 'Enter your organisation.'),
      website: text(300).url('Enter a full link starting with https://').optional(),
      industry: optional(100),
      contact_name: text(120).min(2, 'Enter your name.'),
      job_title: optional(120),
      email,
      phone,
      interest: z.enum(SPONSOR_INTERESTS, { message: 'Choose an option.' }),
      preferred_tier: z
        .string()
        .refine((v) => tiers.includes(v) || v === 'Not sure yet', 'Choose an option.')
        .optional(),
      budget_range: z.enum(BUDGET_RANGES).optional(),
      message: optional(3000),
    })
    .safeParse(entries(formData))
  if (!parsed.success) return fieldErrors(parsed.error)
  if (!(await rateLimit('sponsorship', 5, 15))) return rateLimited

  const edition = await getEdition()
  const reference = makeReference('SPN')
  const { error } = await adminDb()
    .from('sponsorship_enquiries')
    .insert({ ...parsed.data, edition_id: edition.id, reference })
  if (error) {
    console.error('[sponsorship]', error.message)
    return unexpected
  }
  return {
    status: 'success',
    reference,
    message: 'Thank you. The partnerships team will contact you with available opportunities.',
  }
}

export async function subscribeNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: 'success', message: 'You are subscribed.' }
  const parsed = z
    .object({
      email,
      first_name: optional(80),
      consent: z.literal('on', { message: 'Please confirm you would like to receive updates.' }),
    })
    .safeParse(entries(formData))
  if (!parsed.success) return fieldErrors(parsed.error)
  if (!(await rateLimit('newsletter', 5, 15))) return rateLimited

  const db = adminDb()
  const { data: existing } = await db
    .from('newsletter_subscribers')
    .select('id, unsubscribed_at')
    .ilike('email', parsed.data.email)
    .maybeSingle()

  const done: FormState = { status: 'success', message: 'Thank you. You will receive summit updates by email.' }

  if (existing) {
    if (existing.unsubscribed_at) {
      await db
        .from('newsletter_subscribers')
        .update({ unsubscribed_at: null, consent_at: new Date().toISOString() })
        .eq('id', existing.id)
    }
    return done
  }

  const { error } = await db.from('newsletter_subscribers').insert({
    email: parsed.data.email,
    first_name: parsed.data.first_name ?? null,
    source: 'website',
    consent_at: new Date().toISOString(),
    unsubscribe_token: makeToken(),
  })
  if (error && error.code !== '23505') {
    console.error('[newsletter]', error.message)
    return unexpected
  }
  return done
}
