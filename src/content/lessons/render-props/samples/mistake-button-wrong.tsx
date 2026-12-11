import { useState, type ReactNode } from 'react'

function Disclosure({ children }: { children: (open: boolean, toggle: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false)
  return children(open, () => setOpen(!open))
}

export function Details() {
  return <Disclosure>{(open, toggle) => <div onClick={toggle}>Details {open && <p>Ships in two days.</p>}</div>}</Disclosure>
}
