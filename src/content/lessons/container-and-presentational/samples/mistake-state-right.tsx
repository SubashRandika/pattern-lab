import { useState } from 'react'

export function SortingRule({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        What fits?
      </button>
      {open && <p>{text}</p>}
    </div>
  )
}
