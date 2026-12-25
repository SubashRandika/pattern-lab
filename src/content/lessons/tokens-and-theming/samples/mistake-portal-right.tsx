import { useState } from 'react'
import { createPortal } from 'react-dom'

export function FoyerScreen() {
  const [open, setOpen] = useState(false)
  return (
    <section className="panel" data-theme="light">
      <p>Next show: 20:00</p>
      <button onClick={() => setOpen(!open)}>Languages</button>
      {open && createPortal(
        <ul className="menu" data-theme="light">
          <li>English</li><li>Suomi</li>
        </ul>,
        document.body)}
    </section>
  )
}
