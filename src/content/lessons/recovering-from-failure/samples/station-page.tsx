import { startTransition, Suspense, use, useEffect, useState } from 'react'
import { Boundary, time } from './parts'
import { loadStation, refreshStation, type Snapshot, whatFailed } from './station'

type NumbersProps = { code: string; snapshot: Promise<Snapshot>; setSnapshot: (next: Promise<Snapshot>) => void }

function StationNumbers({ code, snapshot, setSnapshot }: NumbersProps) {
  const { station, updatedAt, failedAt } = use(snapshot)

  useEffect(() => {
    // Only while the numbers are on screen, never behind an error: 30 seconds after they appeared.
    const timer = setTimeout(() => startTransition(() => setSnapshot(refreshStation(code, snapshot))), 30_000)
    return () => clearTimeout(timer)
  }, [code, snapshot, setSnapshot])

  if (!station) return <p>There is no station {code}. It may have closed: choose another one.</p>
  return (
    <>
      <h2>{station.name}</h2>
      <p>{station.bikes} bikes, {station.docks} free docks</p>
      <p role="status">{failedAt ? `Could not update at ${time(failedAt)}. These numbers are from ${time(updatedAt)}.` : `Updated at ${time(updatedAt)}.`}</p>
    </>
  )
}

function Failed({ error, onTryAgain }: { error: unknown; onTryAgain: () => void }) {
  return (
    <div role="alert">
      <p>{whatFailed(error)}</p>
      <button onClick={onTryAgain}>Try again</button>
    </div>
  )
}

export function StationPage({ code }: { code: string }) {
  const [snapshot, setSnapshot] = useState(() => loadStation(code))
  const [attempt, setAttempt] = useState(0)

  function tryAgain() {
    setSnapshot(loadStation(code)) // a new promise: the failed one would fail again at once
    setAttempt((n) => n + 1) // a new boundary, which forgets the error
  }

  return (
    <Boundary key={attempt} fallback={(error) => <Failed error={error} onTryAgain={tryAgain} />}>
      <Suspense fallback={<p role="status">Loading the station…</p>}>
        <StationNumbers code={code} snapshot={snapshot} setSnapshot={setSnapshot} />
      </Suspense>
    </Boundary>
  )
}
