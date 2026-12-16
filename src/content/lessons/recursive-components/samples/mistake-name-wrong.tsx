import { useState } from 'react'
import type { Entry } from './files'

type ListProps = { entries: Entry[]; open: string[]; onOpen: (name: string) => void }

function List({ entries, open, onOpen }: ListProps) {
  return (
    <ul>
      {entries.map(({ name, children }) => (
        <li key={name}>
          {children ? <button onClick={() => onOpen(name)}>{name}</button> : name}
          {children && open.includes(name) && <List entries={children} open={open} onOpen={onOpen} />}
        </li>
      ))}
    </ul>
  )
}

export function Tree({ entries }: { entries: Entry[] }) {
  const [open, setOpen] = useState<string[]>([])
  return <List entries={entries} open={open} onOpen={(name) => setOpen([...open, name])} />
}
