import { Component, type ReactNode, startTransition, Suspense, use, useEffect, useState } from 'react'

export type Station = { code: string; name: string; bikes: number; docks: number }
/** Fails with an error that has a `status`: 503 when the server is busy, 404 when there is no such station. */
export type FetchStation = (code: string) => Promise<Station>
/** In milliseconds: the wait before the first retry, and the time between refreshes. */
export type Timing = { firstWait: number; refreshEvery: number }

class Boundary extends Component<{ fallback: (error: unknown) => ReactNode; children: ReactNode }, { failed: boolean; error: unknown }> {
  state = { failed: false, error: null as unknown }
  static getDerivedStateFromError(error: unknown) {
    return { failed: true, error }
  }
  render() {
    return this.state.failed ? this.props.fallback(this.state.error) : this.props.children
  }
}

export function createStationPage(fetchStation: FetchStation, { refreshEvery }: Timing) {
  type NumbersProps = { code: string; station: Promise<Station>; setStation: (next: Promise<Station>) => void }

  function StationNumbers({ code, station, setStation }: NumbersProps) {
    const { name, bikes, docks } = use(station)

    useEffect(() => {
      const timer = setTimeout(() => startTransition(() => setStation(fetchStation(code))), refreshEvery)
      return () => clearTimeout(timer)
    }, [code, station, setStation])

    return (
      <>
        <h2>{name}</h2>
        <p>{bikes} bikes, {docks} free docks</p>
      </>
    )
  }

  return function StationPage({ code }: { code: string }) {
    const [station, setStation] = useState(() => fetchStation(code))
    const [attempt, setAttempt] = useState(0)

    return (
      <Boundary key={attempt} fallback={() => (
        <div role="alert"><p>Something went wrong.</p><button onClick={() => setAttempt((n) => n + 1)}>Try again</button></div>
      )}>
        <Suspense fallback={<p role="status">Loading the station…</p>}>
          <StationNumbers code={code} station={station} setStation={setStation} />
        </Suspense>
      </Boundary>
    )
  }
}
