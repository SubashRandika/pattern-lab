import { Suspense, use } from 'react'
import { getRoute } from './walks'

function Route({ walk }: { walk: string }) {
  const route = use(getRoute(walk))
  return <p>{route.distance}, {route.climb} of climbing, from {route.start}</p>
}

export function RoutePage({ walk }: { walk: string }) {
  return (
    <>
      <h1>{walk}</h1>
      <Suspense fallback={<p role="status">Loading the route…</p>}>
        <Route walk={walk} />
      </Suspense>
    </>
  )
}
