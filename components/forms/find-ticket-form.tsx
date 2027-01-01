'use client'

import { useActionState } from 'react'
import { retrieveTicket } from '@/app/actions/registration'
import { idle } from '@/lib/form-state'
import { FormMessage, SubmitButton, TextField } from './fields'

export function FindTicketForm() {
  const [state, action] = useActionState(retrieveTicket, idle)
  const e = state.fieldErrors ?? {}
  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <FormMessage state={state} />
      <TextField name="email" type="email" label="Email address" required autoComplete="email" error={e.email} />
      <TextField name="reference" label="Reference" required hint="For example KTS27-1A2B3C4D" maxLength={20} error={e.reference} />
      <SubmitButton className="self-start">Find my ticket</SubmitButton>
    </form>
  )
}
