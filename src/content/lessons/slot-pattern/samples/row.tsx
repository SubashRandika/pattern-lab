import { useState, type ReactNode } from 'react'
import { isFilled } from './is-filled'

type RowProps = { title: string; start?: ReactNode; end?: ReactNode; details?: ReactNode }

export function Row({ title, start, end, details }: RowProps) {
  const [open, setOpen] = useState(false)
  return (
    <li>
      <div style={{ display: 'flex', gap: 12 }}>
        {isFilled(start) && <div>{start}</div>}
        <div style={{ flex: 1 }}>{title}</div>
        {isFilled(end) && <div>{end}</div>}
        {isFilled(details) && <button aria-expanded={open} aria-label={`Details of ${title}`} onClick={() => setOpen(!open)}>Details</button>}
      </div>
      {open && details}
    </li>
  )
}

const Cover = () => <span aria-hidden>📕</span>
const Stock = ({ left }: { left: number }) => <strong>{left} left</strong>
const Loans = ({ names }: { names: string[] }) => <p>Lent to {names.join(' and ')}</p>

export function App() {
  return (
    <ul>
      <Row
        title="Dune"
        end={<Stock left={3} />}
        details={<Loans names={['Ada', 'Alan']} />}
        start={<Cover />}
      />
    </ul>
  )
}
