import { lazy, Suspense, useState } from 'react'

export function Report() {
  const [year, setYear] = useState(2026)
  const SalesChart = lazy(() => import('./sales-chart'))

  return (
    <>
      <button onClick={() => setYear(year - 1)}>Year before: {year - 1}</button>
      <Suspense fallback={<p role="status">Loading the chart…</p>}>
        <SalesChart />
      </Suspense>
    </>
  )
}
