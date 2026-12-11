'use client'
import { useId, type ComponentProps } from 'react'

type Props = ComponentProps<'input'> & { label: string; hint?: string; error?: string }

export function Input({ label, hint, error, className = '', ...rest }: Props) {
  const id = useId()
  const note = error ?? hint
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={note ? `${id}-note` : undefined}
        className={`h-10 w-full rounded-control border bg-inset px-3 placeholder:text-fg-3 disabled:opacity-50 ${error ? 'border-error' : 'border-control'}`} {...rest} />
      {note && <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? 'text-error' : 'text-fg-3'}`}>{error ? `Error: ${error}` : note}</p>}
    </div>
  )
}
