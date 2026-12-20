import { Suspense, use, useState } from 'react'
import { fetchStation, type Station } from './bikes'
import { Boundary } from './parts'

function StationNumbers({ station }: { station: Promise<Station> }) {
  const { name, bikes, docks } = use(station)
  return <><h2>{name}</h2><p>{bikes} bikes, {docks} free docks</p></>
}

export function StationPage({ code }: { code: string }) {
  const [station, setStation] = useState(() => fetchStation(code))
  const [attempt, setAttempt] = useState(0)

  function tryAgain() {
    setStation(fetchStation(code)) // a new request
    setAttempt((n) => n + 1) // a new boundary
  }

  return (
    <Boundary key={attempt} fallback={() => (
      <div role="alert"><p>This station could not be loaded.</p><button onClick={tryAgain}>Try again</button></div>
    )}>
      <Suspense fallback={<p role="status">Loading the station…</p>}>
        <StationNumbers station={station} />
      </Suspense>
    </Boundary>
  )
}
