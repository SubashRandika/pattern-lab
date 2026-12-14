import { memo, useState } from 'react'

const Chart = memo(function Chart({ points }: { points: number[] }) {
  return <svg role="img" aria-label={`${points.length} points`} />
})

export function Report({ sales, year }: { sales: { year: number; amount: number }[]; year: number }) {
  const [note, setNote] = useState('')
  return (
    <>
      <input aria-label="Note" value={note} onChange={(event) => setNote(event.target.value)} />
      <Chart points={sales.filter((sale) => sale.year === year).map((sale) => sale.amount)} />
    </>
  )
}
