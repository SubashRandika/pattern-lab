import { useState } from 'react'
import { checkEntry, emptyEntry } from './rules'

export function EmailField() {
  const [email, setEmail] = useState('')
  const [left, setLeft] = useState(false)
  const error = left ? checkEntry({ ...emptyEntry, email }).email : undefined

  return (
    <label>
      Email
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setLeft(true)}
        style={{ outline: error ? '2px solid red' : undefined }} />
    </label>
  )
}
