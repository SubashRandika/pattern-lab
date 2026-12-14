// next.config.ts: reactCompiler: { compilationMode: 'annotation' }
import { useState } from 'react'
import type { Sale } from './sales'
import { SalesChart } from './sales-chart'

export function Dashboard({ sales, year }: { sales: Sale[]; year: number }) {
  'use memo'
  const [note, setNote] = useState('')
  const points = sales.filter((sale) => sale.year === year)
  return (
    <>
      <label>Note <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
      <SalesChart points={points} onPick={() => {}} />
    </>
  )
}

export function Help() {
  return <p>Pick a month to see its orders.</p>
}
