import { useEffect, useState } from 'react'

export type Flight = { id: string; to: string; time: string }
export type Search = (query: string, options: { signal?: AbortSignal }) => Promise<Flight[]>

export function createDepartureSearch(searchFlights: Search, giveUpAfter = 4000) {
  return function DepartureSearch() {
    const [query, setQuery] = useState('')
    const [flights, setFlights] = useState<Flight[]>([])
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
      if (!query) return
      let current = true
      searchFlights(query, {}).then(
        (found) => { if (current) { setFlights(found); setError(null) } },
        () => { if (current) setError('The departures could not be loaded.') },
      )
      return () => { current = false }
    }, [query])

    return (
      <>
        <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        {error && <p role="alert">{error}</p>}
        <ul aria-label="Departures">{flights.map((f) => <li key={f.id}>{f.time} {f.to}</li>)}</ul>
      </>
    )
  }
}
