export type FormState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  reference?: string
  fieldErrors?: Record<string, string>
}

export const idle: FormState = { status: 'idle' }
