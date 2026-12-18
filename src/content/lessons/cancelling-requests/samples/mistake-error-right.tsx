import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

export function DepartureSearch() {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!query) return
    const controller = new AbortController()
    searchFlights(query, { signal: controller.signal }).then(
      (found) => { setFlights(found); setError(null) },
      () => { if (!controller.signal.aborted) setError('The departures could not be loaded.') },
    )
    return () => controller.abort()
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {error && <p role="alert">{error}</p>}
      {query && <Results flights={flights} />}
    </>
  )
}
