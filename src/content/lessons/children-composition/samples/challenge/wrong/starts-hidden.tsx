import { useState, type ReactNode } from 'react'

export function Card({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <section>
      <h2>{title}</h2>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'} {title}</button>
      <div hidden={!open}>{children}</div>
    </section>
  )
}
