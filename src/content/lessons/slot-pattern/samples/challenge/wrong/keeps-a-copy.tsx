import { useState, type ReactNode } from 'react'

type PanelProps = { title: string; actions?: ReactNode; help?: ReactNode; footer?: ReactNode; children: ReactNode }

const isFilled = (slot: ReactNode) => slot != null && typeof slot !== 'boolean'

export function Panel({ title, actions, help, footer: given = 'Updated today', children }: PanelProps) {
  const [footer] = useState(given)
  const [open, setOpen] = useState(false)
  return (
    <section aria-label={title}>
      <h2>{title}</h2>
      {isFilled(actions) && <div>{actions}</div>}
      {isFilled(help) && <button aria-expanded={open} onClick={() => setOpen(!open)}>Help</button>}
      {open && help}
      <div>{children}</div>
      {isFilled(footer) && <footer>{footer}</footer>}
    </section>
  )
}
