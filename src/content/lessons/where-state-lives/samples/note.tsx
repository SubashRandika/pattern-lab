import { useState } from 'react'

export function Note() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Tip</button>
      {open && <p>Let the dough rest for an hour.</p>}
    </>
  )
}
