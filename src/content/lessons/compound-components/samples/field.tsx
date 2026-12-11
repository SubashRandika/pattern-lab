import { createContext, useContext, useId, type ComponentProps, type ReactNode } from 'react'

type FieldState = { id: string; error?: string }
const FieldContext = createContext<FieldState | null>(null)

function useField(part: string) {
  const field = useContext(FieldContext)
  if (!field) throw new Error(`${part} must be inside Field`)
  return field
}

export function Field({ error, children }: { error?: string; children: ReactNode }) {
  const id = useId()
  return <FieldContext value={{ id, error }}>{children}</FieldContext>
}

export function FieldLabel({ children }: { children: ReactNode }) {
  const { id } = useField('FieldLabel')
  return <label htmlFor={id}>{children}</label>
}

export function FieldInput(props: ComponentProps<'input'>) {
  const { id, error } = useField('FieldInput')
  return <input {...props} id={id} aria-invalid={Boolean(error)} aria-describedby={error && `${id}-error`} />
}

export function FieldError() {
  const { id, error } = useField('FieldError')
  return error ? <p id={`${id}-error`}>{error}</p> : null
}

export function SignUp() {
  return (
    <Field error="Enter a valid email address.">
      <FieldLabel>Email</FieldLabel>
      <FieldError />
      <FieldInput type="email" />
    </Field>
  )
}
