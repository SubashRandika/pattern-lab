import type { ReactNode } from 'react'

type RowProps = { title: string; start?: ReactNode; end?: ReactNode }

export function Row({ title, start, end }: RowProps) {
  return (
    <li className="row">
      <div className="row-start">{start}</div>
      <div className="row-main">{title}</div>
      <div className="row-end">{end}</div>
    </li>
  )
}

const Stock = ({ left }: { left: number }) => <>{left} left</>

export function App() {
  return (
    <ul>
      <Row title="Dune" start="📕" end={<Stock left={3} />} />
      <Row title="Ada" start="👩" end={<button>Message</button>} />
      <Row title="Opening hours" />
    </ul>
  )
}
