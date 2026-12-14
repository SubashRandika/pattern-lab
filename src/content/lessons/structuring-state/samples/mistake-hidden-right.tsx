import { useState, type ReactNode } from 'react'

export function Replies({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(true)

  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'} {count} replies</button>
      {open && children}
    </>
  )
}
