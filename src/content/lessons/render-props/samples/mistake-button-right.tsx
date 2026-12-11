import { useState, type ReactNode } from 'react'

function Disclosure({ label, children }: { label: string; children: (open: boolean) => ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{label}</button>
      {children(open)}
    </>
  )
}

export function Details() {
  return <Disclosure label="Details">{(open) => open && <p>Ships in two days.</p>}</Disclosure>
}
