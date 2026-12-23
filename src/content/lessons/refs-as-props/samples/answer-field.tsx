import type { Ref } from 'react'
import { TextField } from './text-field'

type AnswerFieldProps = {
  english: string
  value: string
  onChange: (value: string) => void
  ref?: Ref<HTMLInputElement>
}

/** The app's field for one answer, made of the design system's TextField. */
export function AnswerField({ english, value, onChange, ref }: AnswerFieldProps) {
  return (
    <TextField
      label={`“${english}” in Spanish`}
      ref={ref}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onClear={() => onChange('')}
    />
  )
}
