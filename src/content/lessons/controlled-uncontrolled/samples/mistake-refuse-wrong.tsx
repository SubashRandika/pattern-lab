import { useState } from 'react'

export function Phone() {
  const [phone, setPhone] = useState('')
  const change = (text: string) => { if (/^\d*$/.test(text)) setPhone(text) }
  return <label>Phone <input value={phone} onChange={(event) => change(event.target.value)} /></label>
}
