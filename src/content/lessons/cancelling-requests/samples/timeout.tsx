import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

export function DepartureSearch({ giveUpAfter = 4000 }: { giveUpAfter?: number }) {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!query) return
    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(giveUpAfter)])
    searchFlights(query, { signal }).then(
      (found) => { setFlights(found); setError(null) },
      (reason: unknown) => {
        if (controller.signal.aborted) return
        const slow = reason instanceof Error && reason.name === 'TimeoutError'
        setError(slow ? 'The airport’s system is slow. Try again in a moment.' : 'The departures could not be loaded.')
      },
    )
    return () => controller.abort()
  }, [query, giveUpAfter])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {error && <p role="alert">{error}</p>}
      {query && <Results flights={flights} />}
    </>
  )
}
