import { useState, type ReactNode } from 'react'

export function Replies({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(true)

  return (
    <>
      <button onClick={() => setOpen(!open)}>{open ? '−' : '+'}</button>
      {open && children}
    </>
  )
}
