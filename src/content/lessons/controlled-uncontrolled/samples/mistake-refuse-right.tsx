import { useId, useState } from 'react'

export function Phone() {
  const [phone, setPhone] = useState('')
  const id = useId()
  const wrong = !/^\d*$/.test(phone)
  return (
    <>
      <label>Phone <input value={phone} onChange={(event) => setPhone(event.target.value)} aria-invalid={wrong} aria-describedby={id} /></label>
      <p id={id}>{wrong ? 'Use digits only.' : ''}</p>
    </>
  )
}
