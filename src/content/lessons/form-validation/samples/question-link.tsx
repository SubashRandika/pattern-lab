import { useId } from 'react'

export function PhoneField({ error }: { error?: string }) {
  const id = useId()
  return (
    <>
      <label htmlFor={id}>Emergency phone</label>
      <input id={id} type="tel" aria-invalid={Boolean(error)} aria-describedby={`${id}-error`} />
      {error && <p id="phone-error">{error}</p>}
    </>
  )
}
