import { Suspense, use } from 'react'
import { Loading, Route, Weather } from './parts'
import { getReports } from './walks'

function Reports({ walk }: { walk: string }) {
  const reports = use(getReports(walk))
  return (
    <Suspense fallback={<Loading what="reports" />}>
      <ul aria-label="Reports">{reports.map((r) => <li key={r.id}>{r.by}: {r.text}</li>)}</ul>
    </Suspense>
  )
}

export function WalkPage({ walk }: { walk: string }) {
  return (
    <Suspense fallback={<Loading what="the walk" />}>
      <Route walk={walk} />
      <Weather walk={walk} />
      <Reports walk={walk} />
    </Suspense>
  )
}
