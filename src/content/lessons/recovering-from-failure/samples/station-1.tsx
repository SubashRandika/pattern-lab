import { startTransition, Suspense, use, useEffect, useState } from 'react'
import { fetchStation, type Station } from './bikes'
import { Boundary } from './parts'

function StationNumbers({ station }: { station: Promise<Station> }) {
  const { name, bikes, docks } = use(station)
  return <><h2>{name}</h2><p>{bikes} bikes, {docks} free docks</p></>
}

export function StationPage({ code }: { code: string }) {
  const [station, setStation] = useState(() => fetchStation(code))
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => startTransition(() => setStation(fetchStation(code))), 30_000)
    return () => clearTimeout(timer)
  }, [code, station])

  return (
    <Boundary key={attempt} fallback={() => (
      <div role="alert"><p>Something went wrong.</p><button onClick={() => setAttempt((n) => n + 1)}>Try again</button></div>
    )}>
      <Suspense fallback={<p role="status">Loading the station…</p>}>
        <StationNumbers station={station} />
      </Suspense>
    </Boundary>
  )
}
