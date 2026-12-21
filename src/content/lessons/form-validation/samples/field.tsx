import { type ReactNode, useId } from 'react'

/** What a control needs to be named by its label and described by its error. */
export type ControlProps = { id: string; 'aria-invalid': boolean; 'aria-describedby': string | undefined }

type FieldProps = { label: string; error?: string; children: (control: ControlProps) => ReactNode }

export function Field({ label, error, children }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? errorId : undefined })}
      {error && <p id={errorId}>{error}</p>}
    </div>
  )
}
