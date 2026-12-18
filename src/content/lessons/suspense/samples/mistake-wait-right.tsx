import { startTransition, Suspense, useState } from 'react'
import { Loading, Reports, Route, Weather } from './parts'
import { loadWalk, walkNames } from './walks'

export function WalkPage() {
  const [walk, setWalk] = useState('Ben Nevis')
  function choose(name: string) {
    loadWalk(name)
    startTransition(() => setWalk(name))
  }
  return (
    <>
      {walkNames.map((name) => <button key={name} onClick={() => choose(name)}>{name}</button>)}
      <Suspense key={walk} fallback={<Loading what="the walk" />}>
        <Route walk={walk} />
        <Weather walk={walk} />
        <Suspense fallback={<Loading what="reports" />}>
          <Reports walk={walk} />
        </Suspense>
      </Suspense>
    </>
  )
}
