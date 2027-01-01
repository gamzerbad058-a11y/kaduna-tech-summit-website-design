import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { headers } from 'next/headers'
import type { z } from 'zod'
import { adminDb } from '@/lib/supabase/admin'
import type { FormState } from '@/lib/form-state'

async function clientKey() {
  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  return createHash('sha256').update(ip).digest('hex').slice(0, 32)
}

/** Fixed-window limiter backed by a table, so it holds across serverless instances. Fails closed. */
export async function rateLimit(action: string, limit: number, windowMinutes: number) {
  const bucket = `${action}:${await clientKey()}`
  const db = adminDb()
  const since = new Date(Date.now() - windowMinutes * 60_000).toISOString()
  const { count, error } = await db
    .from('rate_limit_hits')
    .select('id', { count: 'exact', head: true })
    .eq('bucket', bucket)
    .gte('created_at', since)
  if (error) {
    console.error('[rate-limit]', error.message)
    return false
  }
  if ((count ?? 0) >= limit) return false
  await db.from('rate_limit_hits').insert({ bucket })
  return true
}

export function makeReference(prefix: string) {
  return `${prefix}-${randomBytes(4).toString('hex').toUpperCase()}`
}

export function makeToken() {
  return randomBytes(24).toString('hex')
}

export function fieldErrors(error: z.ZodError): FormState {
  const errors: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form')
    if (!errors[key]) errors[key] = issue.message
  }
  return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors: errors }
}

/** Bots fill hidden fields; real visitors never see this one. */
export function isBot(formData: FormData) {
  return Boolean(formData.get('company_website'))
}

export const rateLimited: FormState = {
  status: 'error',
  message: 'Too many submissions from your connection. Please wait a few minutes and try again.',
}

export const unexpected: FormState = {
  status: 'error',
  message: 'Something went wrong on our side. Please try again, or email partnership@kadunatechsummit.com.',
}
