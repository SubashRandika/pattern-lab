import { useState } from 'react'

type Entry = { name: string; children?: Entry[] }

export function Item({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false)
  if (!entry.children) return <li>{entry.name}</li>
  return (
    <li>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{entry.name}</button>
      {open && <ul>{entry.children.map((child) => <Item key={child.name} entry={child} />)}</ul>}
    </li>
  )
}

export function App() {
  return <ul><Item entry={{ name: 'src', children: [{ name: 'app.tsx' }] }} /></ul>
}
