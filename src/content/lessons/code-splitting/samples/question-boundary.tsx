import { lazy, Suspense } from 'react'

const SalesChart = lazy(() => import('./sales-chart'))

export function Dashboard() {
  return (
    <>
      <h1>Sales</h1>
      <Suspense fallback={<p>Loading the chart…</p>}>
        <SalesChart />
      </Suspense>
      <p>Updated today</p>
    </>
  )
}
