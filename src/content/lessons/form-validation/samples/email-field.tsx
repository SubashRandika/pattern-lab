import { useState } from 'react'
import { checkEntry, emptyEntry } from './rules'

export function EmailField() {
  const [email, setEmail] = useState('')
  const [left, setLeft] = useState(false) // has the runner left the field once?

  // Checked at every render, and shown only once the field has been left.
  const error = checkEntry({ ...emptyEntry, email }).email
  const shown = left ? error : undefined

  return (
    <>
      <label>Email <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setLeft(true)} /></label>
      {shown && <p>{shown}</p>}
    </>
  )
}
