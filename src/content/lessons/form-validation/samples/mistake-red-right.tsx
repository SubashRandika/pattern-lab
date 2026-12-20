import { useState } from 'react'
import { Field } from './field'
import { checkEntry, emptyEntry } from './rules'

export function EmailField() {
  const [email, setEmail] = useState('')
  const [left, setLeft] = useState(false)
  const error = left ? checkEntry({ ...emptyEntry, email }).email : undefined

  return (
    <Field label="Email" error={error}>
      {(control) => <input {...control} type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setLeft(true)} />}
    </Field>
  )
}
