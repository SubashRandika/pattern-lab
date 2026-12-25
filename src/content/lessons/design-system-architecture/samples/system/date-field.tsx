// system/date-field.tsx
import { useId } from 'react'

type Props = {
  label: string
  /** A day such as 2027-04-03, or empty. */
  value: string
  onValueChange: (day: string) => void
  hint?: string
  min?: string
}

export function DateField({ label, value, onValueChange, hint, min }: Props) {
  const id = useId()
  return (
    <p>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="date" value={value} min={min}
        aria-describedby={hint && `${id}-hint`}
        onChange={(e) => onValueChange(e.target.value)} />
      {hint && <small id={`${id}-hint`}>{hint}</small>}
    </p>
  )
}
