import { Suspense } from 'react'
import { Loading, Reports, Route, Weather } from './parts'

export function WalkPage({ walk }: { walk: string }) {
  return (
    <>
      <h1>{walk}</h1>
      <Suspense fallback={<Loading what="the walk" />}>
        <Route walk={walk} />
        <Weather walk={walk} />
        <Suspense fallback={<Loading what="reports" />}>
          <Reports walk={walk} />
        </Suspense>
      </Suspense>
    </>
  )
}
