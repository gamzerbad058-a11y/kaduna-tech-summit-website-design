'use client'

import { useFormStatus } from 'react-dom'
import { CircleAlert, CircleCheck, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { FormState } from '@/lib/form-state'

const control =
  'w-full rounded-md border border-input bg-background px-3 text-base text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:opacity-60'

type BaseProps = {
  name: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
}

function Wrapper({ name, label, required, hint, error, className, children }: BaseProps & { children: React.ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-destructive">
            {' *'}
          </span>
        ) : (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${name}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

const describedBy = (name: string, hint?: string, error?: string) =>
  error ? `${name}-error` : hint ? `${name}-hint` : undefined

export function TextField({
  type = 'text',
  defaultValue,
  autoComplete,
  maxLength,
  ...props
}: BaseProps & { type?: string; defaultValue?: string; autoComplete?: string; maxLength?: number }) {
  return (
    <Wrapper {...props}>
      <input
        id={props.name}
        name={props.name}
        type={type}
        required={props.required}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={describedBy(props.name, props.hint, props.error)}
        className={cn(control, 'h-11')}
      />
    </Wrapper>
  )
}

export function TextAreaField({ maxLength, defaultValue, ...props }: BaseProps & { maxLength?: number; defaultValue?: string }) {
  return (
    <Wrapper {...props}>
      <textarea
        id={props.name}
        name={props.name}
        required={props.required}
        maxLength={maxLength}
        defaultValue={defaultValue}
        rows={5}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={describedBy(props.name, props.hint, props.error)}
        className={cn(control, 'min-h-32 py-2.5 leading-relaxed')}
      />
    </Wrapper>
  )
}

export function SelectField({ options, defaultValue, ...props }: BaseProps & { options: string[]; defaultValue?: string }) {
  return (
    <Wrapper {...props}>
      <select
        id={props.name}
        name={props.name}
        required={props.required}
        defaultValue={defaultValue ?? ''}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={describedBy(props.name, props.hint, props.error)}
        className={cn(control, 'h-11')}
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrapper>
  )
}

export function FileField({ accept, ...props }: BaseProps & { accept: string[] }) {
  return (
    <Wrapper {...props}>
      <input
        id={props.name}
        name={props.name}
        type="file"
        required={props.required}
        accept={accept.join(',')}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={describedBy(props.name, props.hint, props.error)}
        className={cn(
          control,
          'h-auto py-2 file:mr-3 file:rounded file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-secondary-foreground',
        )}
      />
    </Wrapper>
  )
}

export function CheckboxField({
  name,
  children,
  required,
  error,
  defaultChecked,
}: {
  name: string
  children: React.ReactNode
  required?: boolean
  error?: string
  defaultChecked?: boolean
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          name={name}
          required={required}
          defaultChecked={defaultChecked}
          aria-invalid={error ? true : undefined}
          className="mt-1 size-4 shrink-0 accent-primary"
        />
        <span>{children}</span>
      </label>
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}
    </div>
  )
}

/** Hidden from people and assistive tech; bots that fill it are rejected server-side. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

export function SubmitButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        'inline-flex h-12 items-center justify-center gap-2 rounded-md bg-summit px-6 font-bold text-summit-foreground transition-colors hover:bg-cobalt focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-70',
        className,
      )}
    >
      {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {pending ? 'Submitting' : children}
    </button>
  )
}

export function FormMessage({ state }: { state: FormState }) {
  if (state.status === 'idle' || !state.message) return null
  const ok = state.status === 'success'
  return (
    <div
      role={ok ? 'status' : 'alert'}
      className={cn(
        'flex items-start gap-3 rounded-md border p-4 text-sm leading-relaxed',
        ok ? 'border-primary/30 bg-secondary text-foreground' : 'border-destructive/30 bg-destructive/5 text-destructive',
      )}
    >
      {ok ? <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /> : <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
      <div className="flex flex-col gap-1">
        <p className="font-semibold">{state.message}</p>
        {state.reference && (
          <p>
            Your reference is <span className="font-mono font-bold">{state.reference}</span>. Keep it for any follow-up.
          </p>
        )}
      </div>
    </div>
  )
}
