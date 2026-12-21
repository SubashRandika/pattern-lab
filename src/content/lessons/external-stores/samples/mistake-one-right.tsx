import { useState } from 'react'

export function Details({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Details</button>
      {open && <p>{text}</p>}
    </div>
  )
}
