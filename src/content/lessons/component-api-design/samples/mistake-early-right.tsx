import type { ComponentProps } from 'react'

type NoteFieldProps = ComponentProps<'textarea'> & { label: string }

export function NoteField({ label, ...rest }: NoteFieldProps) {
  return <label>{label} <textarea {...rest} /></label>
}

export const TripNote = () => <NoteField label="Reason" name="reason" />
