import { memo, useState, type ReactNode } from 'react'
import { SalesChart } from './sales-chart'

const Chart = memo(SalesChart)

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>
}

export function Dashboard({ sales }: { sales: number[] }) {
  const [note, setNote] = useState('')
  return (
    <>
      <label>Note <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
      <Panel title="Sales">
        <Chart sales={sales} />
      </Panel>
    </>
  )
}
