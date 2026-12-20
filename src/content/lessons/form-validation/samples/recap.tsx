import { useId, useState } from 'react'
import { checkEntry, emptyEntry } from './rules'

export function EmailField() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [left, setLeft] = useState(false)
  // Worked out at every render; shown once the field has been left
  const error = left ? checkEntry({ ...emptyEntry, email }).email : undefined

  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" value={email}
        onChange={(e) => setEmail(e.target.value)} onBlur={() => setLeft(true)}
        aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
      {error && <p id={`${id}-error`}>{error}</p>}
    </>
  )
}
