import { useState, type ReactNode } from 'react'

function Panel({ help, children }: { help: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <section>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Help</button>
      {open && help}
      {children}
    </section>
  )
}

function Guide() {
  console.log('Guide runs')
  return <p>Scan the code on the back of the book.</p>
}

export function App() {
  return <Panel help={<Guide />}>Lend a book</Panel>
}
