import { useRef, useState } from 'react'
import type { Sale } from './sales'
import { SalesChart } from './sales-chart'

export function Dashboard({ sales, year }: { sales: Sale[]; year: number }) {
  const renders = useRef(0)
  renders.current += 1
  const [note, setNote] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const points = sales.filter((sale) => sale.year === year)
  return (
    <>
      <label>Note <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
      <SalesChart points={points} onPick={setPicked} />
      {picked && <p>Picked: {picked}</p>}
    </>
  )
}
