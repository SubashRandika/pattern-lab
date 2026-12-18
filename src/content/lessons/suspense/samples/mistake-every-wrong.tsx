import { Suspense } from 'react'
import { Loading, Reports, Route, Weather } from './parts'

export function WalkPage({ walk }: { walk: string }) {
  return (
    <>
      <h1>{walk}</h1>
      <Suspense fallback={<Loading what="the route" />}>
        <Route walk={walk} />
      </Suspense>
      <Suspense fallback={<Loading what="the weather" />}>
        <Weather walk={walk} />
      </Suspense>
      <Suspense fallback={<Loading what="reports" />}>
        <Reports walk={walk} />
      </Suspense>
    </>
  )
}
