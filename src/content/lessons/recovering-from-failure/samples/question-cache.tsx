import { Suspense, use, useState } from 'react'
import { fetchStation, type Station } from './bikes'
import { Boundary } from './parts'

const cache = new Map<string, Promise<Station>>()
function getStation(code: string) {
  if (!cache.has(code)) cache.set(code, fetchStation(code))
  return cache.get(code)!
}

function Bikes({ code }: { code: string }) {
  return <p>{use(getStation(code)).bikes} bikes</p>
}

export function StationPage({ code }: { code: string }) {
  const [attempt, setAttempt] = useState(0)
  return (
    <Boundary key={attempt} fallback={() => <button onClick={() => setAttempt((n) => n + 1)}>Try again</button>}>
      <Suspense fallback={<p role="status">Loading…</p>}><Bikes code={code} /></Suspense>
    </Boundary>
  )
}
