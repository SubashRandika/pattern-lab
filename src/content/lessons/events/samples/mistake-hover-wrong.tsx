import { useState } from 'react'

export function Info() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>Size</button>
      {open && <p>The long side, in pixels</p>}
    </>
  )
}
