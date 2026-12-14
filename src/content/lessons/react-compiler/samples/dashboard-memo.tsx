import { memo, useCallback, useMemo, useState } from 'react'
import type { Sale } from './sales'
import { SalesChart } from './sales-chart'

const Chart = memo(SalesChart)

export function Dashboard({ sales, year }: { sales: Sale[]; year: number }) {
  const [note, setNote] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const points = useMemo(() => sales.filter((sale) => sale.year === year), [sales, year])
  const pick = useCallback((month: string) => setPicked(month), [])
  return (
    <>
      <label>Note <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
      <Chart points={points} onPick={pick} />
      {picked && <p>Picked: {picked}</p>}
    </>
  )
}
