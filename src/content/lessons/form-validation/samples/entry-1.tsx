import { useState } from 'react'
import { checkEntry, emptyEntry } from './rules'

export function EmailField() {
  const [email, setEmail] = useState('')
  const error = checkEntry({ ...emptyEntry, email }).email // checked at every key, from the start

  return (
    <>
      <label>Email <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ borderColor: error ? 'red' : undefined }} /></label>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </>
  )
}
