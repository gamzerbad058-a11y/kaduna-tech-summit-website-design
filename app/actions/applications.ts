'use server'

import { z } from 'zod'
import { applications, MAX_UPLOAD_BYTES, type FieldDef } from '@/lib/applications'
import { getApplicationWindows, getEdition, getTracks, isWindowOpen, type ApplicationType } from '@/lib/data'
import type { FormState } from '@/lib/form-state'
import { adminDb } from '@/lib/supabase/admin'
import { fieldErrors, isBot, makeReference, rateLimit, rateLimited, unexpected } from '@/lib/server-utils'

const base = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name.').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email address.').max(200),
  phone: z.string().trim().regex(/^\+?[0-9\s-]{7,20}$/, 'Enter a valid phone number.'),
  consent: z.literal('on', { message: 'Please confirm to continue.' }),
})

function fieldSchema(field: FieldDef, options: string[] | undefined) {
  let s: z.ZodType<string | undefined>
  if (options) {
    const str = z.string().refine((v) => options.includes(v), 'Choose one of the listed options.')
    s = field.required ? str : str.optional()
  } else {
    let str = z.string().trim().max(field.max ?? 300, `Keep this under ${field.max ?? 300} characters.`)
    if (field.kind === 'url') str = str.url('Enter a full link starting with https://')
    if (field.kind === 'email') str = str.email('Enter a valid email address.')
    s = field.required ? str.min(1, `${field.label} is required.`) : str.optional()
  }
  return s
}

export async function submitApplication(type: ApplicationType, _prev: FormState, formData: FormData): Promise<FormState> {
  const config = applications[type]
  if (!config) return unexpected
  if (isBot(formData)) return { status: 'success', message: 'Application received.' }

  const [edition, windows] = await Promise.all([getEdition(), getApplicationWindows()])
  if (!isWindowOpen(windows.find((w) => w.type === type))) {
    return { status: 'error', message: `${config.title} applications are currently closed.` }
  }

  if (!(await rateLimit(`apply:${type}`, 5, 15))) return rateLimited

  const trackTitles = config.fields.some((f) => f.optionsFrom === 'tracks') ? (await getTracks()).map((t) => t.title) : []

  const raw = Object.fromEntries(
    [...formData.entries()].filter(([, v]) => typeof v === 'string' && v !== '').map(([k, v]) => [k, v as string]),
  )

  const baseResult = base.safeParse(raw)
  const shape: Record<string, z.ZodType<string | undefined>> = {
    organisation: config.organisationRequired
      ? z.string().trim().min(1, `${config.organisationLabel} is required.`).max(160)
      : z.string().trim().max(160).optional(),
  }
  for (const field of config.fields) {
    shape[field.name] = fieldSchema(field, field.optionsFrom === 'tracks' ? trackTitles : field.options)
  }
  const extraResult = z.object(shape).safeParse(raw)

  if (!baseResult.success || !extraResult.success) {
    const issues = [...(baseResult.error?.issues ?? []), ...(extraResult.error?.issues ?? [])]
    return fieldErrors(new z.ZodError(issues))
  }

  let upload: File | null = null
  if (config.file) {
    const file = formData.get(config.file.name)
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_UPLOAD_BYTES) {
        return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors: { [config.file.name]: 'Files must be 10 MB or smaller.' } }
      }
      if (!config.file.accept.includes(file.type)) {
        return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors: { [config.file.name]: config.file.hint } }
      }
      upload = file
    } else if (config.file.required) {
      return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors: { [config.file.name]: `${config.file.label} is required.` } }
    }
  }

  const { full_name, email, phone } = baseResult.data
  const { organisation, ...payload } = extraResult.data
  const reference = makeReference(config.prefix)
  const db = adminDb()

  const filePaths: string[] = []
  if (upload) {
    const ext = upload.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin'
    const path = `${edition.slug}/${type}/${reference}/${config.file!.name}.${ext}`
    const { error } = await db.storage.from('applications').upload(path, upload, { contentType: upload.type, upsert: false })
    if (error) {
      console.error('[applications] upload', error.message)
      return unexpected
    }
    filePaths.push(path)
  }

  const { error } = await db.from('applications').insert({
    edition_id: edition.id,
    type,
    reference,
    full_name,
    email,
    phone,
    organisation: organisation ?? null,
    payload,
    file_paths: filePaths,
  })

  if (error) {
    if (filePaths.length) await db.storage.from('applications').remove(filePaths)
    if (error.code === '23505') {
      return {
        status: 'error',
        message: `An application for ${config.title.toLowerCase()} has already been submitted with this email address. Contact us if you need to update it.`,
      }
    }
    console.error('[applications] insert', error.message)
    return unexpected
  }

  return {
    status: 'success',
    reference,
    message: 'Thank you. Your application has been received and will be reviewed by the summit team.',
  }
}
