import type { ReactNode } from 'react'
import { isFilled } from './is-filled'

export function Row({ title, start, end }: { title: string; start?: ReactNode; end?: ReactNode }) {
  return (
    <li className="row">
      {isFilled(start) && <div className="row-start">{start}</div>}
      <div className="row-main">{title}</div>
      {isFilled(end) && <div className="row-end">{end}</div>}
    </li>
  )
}

export function Member({ name, isNew, loans }: { name: string; isNew: boolean; loans: number }) {
  return <Row title={name} start={isNew && '🆕'} end={loans} />
}
