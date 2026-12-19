import { Component, type ReactNode, startTransition, Suspense, use, useEffect, useState } from 'react'

export type Station = { code: string; name: string; bikes: number; docks: number }
/** Fails with an error that has a `status`: 503 when the server is busy, 404 when there is no such station. */
export type FetchStation = (code: string) => Promise<Station>
/** In milliseconds: the wait before the first retry, and the time between refreshes. */
export type Timing = { firstWait: number; refreshEvery: number }
type Snapshot = { station: Station | null; updatedAt: number; failedAt: number | null }

const statusOf = (error: unknown) => (error as { status?: number } | null)?.status
const canPass = (error: unknown) => [429, 502, 503, 504].includes(statusOf(error) ?? 0) || error instanceof TypeError
const time = (ms: number) => new Date(ms).toLocaleTimeString('en-GB')

function whatFailed(error: unknown) {
  if (statusOf(error) === 503) return 'The bike server is busy, so this station could not be loaded. Wait a minute, then try again.'
  return 'This station could not be loaded. Try again, or come back later.'
}

class Boundary extends Component<{ fallback: (error: unknown) => ReactNode; children: ReactNode }, { failed: boolean; error: unknown }> {
  state = { failed: false, error: null as unknown }
  static getDerivedStateFromError(error: unknown) {
    return { failed: true, error }
  }
  render() {
    return this.state.failed ? this.props.fallback(this.state.error) : this.props.children
  }
}

export function createStationPage(fetchStation: FetchStation, { firstWait, refreshEvery }: Timing) {
  async function withRetries<T>(load: () => Promise<T>, tries = 3): Promise<T> {
    for (let attempt = 1; ; attempt++) {
      try {
        return await load()
      } catch (error) {
        if (attempt === tries || !canPass(error)) throw error
        await new Promise((resolve) => setTimeout(resolve, firstWait * 2 ** (attempt - 1)))
      }
    }
  }

  function loadStation(code: string): Promise<Snapshot> {
    return withRetries(() => fetchStation(code)).then(
      (station) => ({ station, updatedAt: Date.now(), failedAt: null }),
      (error: unknown) => {
        if (statusOf(error) === 404) return { station: null, updatedAt: Date.now(), failedAt: null }
        throw error
      },
    )
  }

  function refreshStation(code: string, last: Promise<Snapshot>): Promise<Snapshot> {
    return last.then(async (previous) => {
      try {
        return { station: await fetchStation(code), updatedAt: Date.now(), failedAt: null }
      } catch {
        return { ...previous, failedAt: Date.now() }
      }
    })
  }

  type NumbersProps = { code: string; snapshot: Promise<Snapshot>; setSnapshot: (next: Promise<Snapshot>) => void }

  function StationNumbers({ code, snapshot, setSnapshot }: NumbersProps) {
    const { station, updatedAt, failedAt } = use(snapshot)

    useEffect(() => {
      const timer = setTimeout(() => startTransition(() => setSnapshot(refreshStation(code, snapshot))), refreshEvery)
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

  return function StationPage({ code }: { code: string }) {
    const [snapshot, setSnapshot] = useState(() => loadStation(code))
    const [attempt, setAttempt] = useState(0)

    function tryAgain() {
      setSnapshot(loadStation(code))
      setAttempt((n) => n + 1)
    }

    return (
      <Boundary key={attempt} fallback={(error) => (
        <div role="alert"><p>{whatFailed(error)}</p><button onClick={tryAgain}>Try again</button></div>
      )}>
        <Suspense fallback={<p role="status">Loading the station…</p>}>
          <StationNumbers code={code} snapshot={snapshot} setSnapshot={setSnapshot} />
        </Suspense>
      </Boundary>
    )
  }
}
