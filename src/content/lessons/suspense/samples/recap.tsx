import { Suspense, use } from 'react'
import { getReports, getRoute } from './walks'

function Route({ walk }: { walk: string }) {
  const route = use(getRoute(walk)) // the same promise at every render
  return <p>{route.distance}, {route.climb} of climbing, from {route.start}</p>
}

function Reports({ walk }: { walk: string }) {
  const reports = use(getReports(walk))
  return <ul aria-label="Reports">{reports.map((r) => <li key={r.id}>{r.by}: {r.text}</li>)}</ul>
}

export function WalkPage({ walk }: { walk: string }) {
  return (
    <>
      <h1>{walk}</h1>
      <Suspense key={walk} fallback={<p role="status">Loading the walk…</p>}>
        <Route walk={walk} />
        <Suspense fallback={<p role="status">Loading reports…</p>}>
          <Reports walk={walk} />
        </Suspense>
      </Suspense>
    </>
  )
}
