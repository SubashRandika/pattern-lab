import { useState } from 'react'
import type { Entry } from './files'

export function Item({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false)
  if (!entry.children) return <li>{entry.name}</li>
  return (
    <li>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{entry.name}</button>
      <ul hidden={!open}>{entry.children.map((child) => <Item key={child.name} entry={child} />)}</ul>
    </li>
  )
}
