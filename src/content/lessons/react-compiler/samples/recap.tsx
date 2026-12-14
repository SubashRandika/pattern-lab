// next.config.ts: { reactCompiler: true }, with babel-plugin-react-compiler installed.
import { useState } from 'react'
import type { Sale } from './sales'
import { SalesChart } from './sales-chart'

export function Dashboard({ sales, year }: { sales: Sale[]; year: number }) {
  const [note, setNote] = useState('')
  const [picked, setPicked] = useState('none')
  const points = sales.filter((sale) => sale.year === year)
  return (
    <>
      <label>Note <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
      <SalesChart points={points} onPick={setPicked} />
      <p>Picked: {picked}</p>
    </>
  )
}
