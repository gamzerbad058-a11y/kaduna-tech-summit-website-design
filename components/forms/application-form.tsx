'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { submitApplication } from '@/app/actions/applications'
import { applications } from '@/lib/applications'
import type { ApplicationType } from '@/lib/data'
import { idle } from '@/lib/form-state'
import {
  CheckboxField,
  FileField,
  FormMessage,
  Honeypot,
  SelectField,
  SubmitButton,
  TextAreaField,
  TextField,
} from './fields'

export function ApplicationForm({ type, trackOptions }: { type: ApplicationType; trackOptions: string[] }) {
  const config = applications[type]
  const [state, action] = useActionState(submitApplication.bind(null, type), idle)
  const e = state.fieldErrors ?? {}

  if (state.status === 'success') {
    return (
      <div className="flex flex-col gap-6">
        <FormMessage state={state} />
        <Link href="/" className="font-semibold text-primary underline-offset-4 hover:underline">
          Return to the homepage
        </Link>
      </div>
    )
  }

  return (
    <form action={action} className="relative flex flex-col gap-6" noValidate>
      <Honeypot />
      <FormMessage state={state} />

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-bold">Your details</legend>
        <TextField name="full_name" label="Full name" required autoComplete="name" maxLength={120} error={e.full_name} />
        <TextField name="email" type="email" label="Email address" required autoComplete="email" maxLength={200} error={e.email} />
        <TextField name="phone" type="tel" label="Phone number" required autoComplete="tel" maxLength={20} error={e.phone} />
        <TextField
          name="organisation"
          label={config.organisationLabel}
          required={config.organisationRequired}
          autoComplete="organization"
          maxLength={160}
          error={e.organisation}
        />
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-bold">Application</legend>
        {config.fields.map((f) => {
          const common = { name: f.name, label: f.label, required: f.required, hint: f.hint, error: e[f.name] }
          if (f.kind === 'textarea') {
            return <TextAreaField key={f.name} {...common} maxLength={f.max} className="sm:col-span-2" />
          }
          if (f.kind === 'select') {
            const options = f.optionsFrom === 'tracks' ? trackOptions : (f.options ?? [])
            return <SelectField key={f.name} {...common} options={options} />
          }
          return <TextField key={f.name} {...common} type={f.kind} maxLength={f.max} autoComplete={f.autoComplete} />
        })}
        {config.file && (
          <FileField
            name={config.file.name}
            label={config.file.label}
            required={config.file.required}
            accept={config.file.accept}
            hint={config.file.hint}
            error={e[config.file.name]}
            className="sm:col-span-2"
          />
        )}
      </fieldset>

      <CheckboxField name="consent" required error={e.consent}>
        I confirm the information provided is accurate and agree to the summit team storing it to process this application, in line
        with the{' '}
        <Link href="/privacy" className="font-semibold text-primary underline underline-offset-4">
          privacy policy
        </Link>
        .
      </CheckboxField>

      <SubmitButton className="self-start">Submit application</SubmitButton>
    </form>
  )
}
