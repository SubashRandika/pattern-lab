import { useId } from 'react'

type DateFieldProps = { label: string; error?: string }

export function DateField({ label, error }: DateFieldProps) {
  const id = useId()
  return (
    <div className={error ? 'field red' : 'field'}>
      <label>{label} <input type="date" {...(error && { 'aria-invalid': true, 'aria-describedby': id })} /></label>
      {error && <p id={id}>{error}</p>}
    </div>
  )
}

export const Arrival = () => <DateField label="Arrival" error="Choose a day after the departure." />
