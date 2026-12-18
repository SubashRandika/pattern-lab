import { Suspense, use } from 'react'
import { fetchRoute } from './walks'

function Route({ walk }: { walk: string }) {
  const route = use(fetchRoute(walk))
  return <p>{route.distance}, {route.climb} of climbing, from {route.start}</p>
}

export function RoutePage({ walk }: { walk: string }) {
  return (
    <Suspense fallback={<p role="status">Loading the route…</p>}>
      <Route walk={walk} />
    </Suspense>
  )
}
