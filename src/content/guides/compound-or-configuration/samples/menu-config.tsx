import { useState } from 'react'

export type Action = { label: string; onSelect: () => void }

export function Menu({ label, actions }: { label: string; actions: Action[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{label}</button>
      {open && (
        <ul>
          {actions.map(({ label, onSelect }) => (
            <li key={label}><button onClick={() => { onSelect(); setOpen(false) }}>{label}</button></li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function FileMenu({ onCopy, onDelete }: { onCopy: () => void; onDelete: () => void }) {
  return <Menu label="File" actions={[{ label: 'Copy', onSelect: onCopy }, { label: 'Delete', onSelect: onDelete }]} />
}
