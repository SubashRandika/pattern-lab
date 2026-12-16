import { useState } from 'react'
import { project, type Entry } from './files'

export function Item({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false)
  if (!entry.children) return <li>{entry.name}</li>

  return (
    <li>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{entry.name}</button>
      {open && (
        <ul>
          {entry.children.map((child) => <Item key={child.name} entry={child} />)}
        </ul>
      )}
    </li>
  )
}

export function Tree({ entries }: { entries: Entry[] }) {
  return <ul>{entries.map((entry) => <Item key={entry.name} entry={entry} />)}</ul>
}

export function App() {
  return <Tree entries={project} />
}
