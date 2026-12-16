import { useState } from 'react'
import type { Entry } from './files'

type ListProps = { entries: Entry[]; above: string; open: string[]; onOpen: (path: string) => void }

function List({ entries, above, open, onOpen }: ListProps) {
  return (
    <ul>
      {entries.map(({ name, children }) => {
        const path = `${above}/${name}`
        return (
          <li key={name}>
            {children ? <button onClick={() => onOpen(path)}>{name}</button> : name}
            {children && open.includes(path) && <List entries={children} above={path} open={open} onOpen={onOpen} />}
          </li>
        )
      })}
    </ul>
  )
}

export function Tree({ entries }: { entries: Entry[] }) {
  const [open, setOpen] = useState<string[]>([])
  return <List entries={entries} above="" open={open} onOpen={(path) => setOpen([...open, path])} />
}
