import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

type Answer = { query: string; flights: Flight[]; error: string | null }

function useDepartures(query: string, giveUpAfter: number) {
  const [answer, setAnswer] = useState<Answer>({ query: '', flights: [], error: null })

  useEffect(() => {
    if (!query) return
    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(giveUpAfter)])
    searchFlights(query, { signal }).then(
      (flights) => setAnswer({ query, flights, error: null }),
      (reason: unknown) => {
        if (controller.signal.aborted) return
        const slow = reason instanceof Error && reason.name === 'TimeoutError'
        setAnswer({ query, flights: [], error: slow ? 'The airport’s system is slow. Try again in a moment.' : 'The departures could not be loaded.' })
      },
    )
    return () => controller.abort()
  }, [query, giveUpAfter])

  return { ...answer, searching: query !== '' && answer.query !== query }
}

export function DepartureSearch({ giveUpAfter = 4000 }: { giveUpAfter?: number }) {
  const [query, setQuery] = useState('')
  const { flights, error, searching } = useDepartures(query, giveUpAfter)

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <p role="status">{searching ? 'Searching…' : ''}</p>
      {error && <p role="alert">{error}</p>}
      {query && !searching && !error && <Results flights={flights} />}
    </>
  )
}
