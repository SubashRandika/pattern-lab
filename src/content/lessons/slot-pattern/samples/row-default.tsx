import type { ReactNode } from 'react'
import { isFilled } from './is-filled'

type RowProps = {
  title: string
  /** Shown at the end of the row. An arrow when it is left out, and nothing for `null`. */
  end?: ReactNode
}

export function Row({ title, end = <span aria-hidden>›</span> }: RowProps) {
  return <li>{title}{isFilled(end) && <div className="row-end">{end}</div>}</li>
}

export function App() {
  return (
    <ul>
      <Row title="Opening hours" />
      <Row title="Fines" end="€2.40" />
      <Row title="Version 4.2" end={null} />
    </ul>
  )
}
