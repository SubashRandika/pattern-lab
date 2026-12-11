import { useState, type ReactNode } from 'react'

// The accordion your team has now. For reference only.
export function OldAccordion({ items }: { items: { id: string; title: string; body: ReactNode }[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return items.map(({ id, title, body }) => (
    <section key={id}>
      <button aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}>{title}</button>
      {open === id && <div>{body}</div>}
    </section>
  ))
}
