import type { ReactNode } from 'react'

type RowProps = { title: string; start?: ReactNode; end?: ReactNode }
const isFilled = (slot: ReactNode) => slot != null && typeof slot !== 'boolean'

export function Row({ title, start, end }: RowProps) {
  return (
    <li className="row">
      {isFilled(start) && <div className="row-start">{start}</div>}
      <div className="row-main">{title}</div>
      {isFilled(end) && <div className="row-end">{end}</div>}
    </li>
  )
}

export function App() {
  return <ul><Row title="Dune" start="📕" end={<strong>3 left</strong>} /></ul>
}
