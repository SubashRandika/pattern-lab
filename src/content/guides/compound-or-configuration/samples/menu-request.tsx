import { useState } from 'react'

type Action = {
  label: string
  onSelect?: () => void
  href?: string // a link, so onSelect is ignored
  hint?: string
  lineAbove?: boolean
}

export function Menu({ label, actions }: { label: string; actions: Action[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{label}</button>
      {open && (
        <ul>
          {actions.map(({ label, onSelect, href, hint, lineAbove }) => (
            <li key={label}>
              {lineAbove && <hr />}
              {href ? <a href={href}>{label}</a> : <button onClick={() => { onSelect?.(); setOpen(false) }}>{label}</button>}
              {hint && <small>{hint}</small>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function ProjectMenu({ onArchive }: { onArchive: () => void }) {
  return (
    <Menu
      label="Project"
      actions={[
        { label: 'Open the website', href: '/site' },
        { label: 'Archive', onSelect: onArchive, hint: 'You can undo this', lineAbove: true },
      ]}
    />
  )
}
