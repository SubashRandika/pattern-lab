import { useEffect, useRef, useState } from 'react'

export type Flight = { id: string; to: string; time: string }
export type Search = (query: string, options: { signal?: AbortSignal }) => Promise<Flight[]>
type Answer = { query: string; flights: Flight[]; error: string | null }

export function createDepartureSearch(searchFlights: Search, giveUpAfter = 4000) {
  return function DepartureSearch() {
    const [query, setQuery] = useState('')
    const [answer, setAnswer] = useState<Answer>({ query: '', flights: [], error: null })
    const last = useRef<AbortController | null>(null)

    useEffect(() => {
      if (!query) return
      last.current?.abort()
      const controller = new AbortController()
      last.current = controller
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(giveUpAfter)])
      searchFlights(query, { signal }).then(
        (flights) => setAnswer({ query, flights, error: null }),
        (reason: unknown) => {
          if (controller.signal.aborted) return
          const slow = reason instanceof Error && reason.name === 'TimeoutError'
          setAnswer({ query, flights: [], error: slow ? 'The airport’s system is slow. Try again in a moment.' : 'The departures could not be loaded.' })
        },
      )
    }, [query])

    const searching = query !== '' && answer.query !== query
    return (
      <>
        <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <p role="status">{searching ? 'Searching…' : ''}</p>
        {answer.error && <p role="alert">{answer.error}</p>}
        <ul aria-label="Departures">{answer.flights.map((f) => <li key={f.id}>{f.time} {f.to}</li>)}</ul>
      </>
    )
  }
}
