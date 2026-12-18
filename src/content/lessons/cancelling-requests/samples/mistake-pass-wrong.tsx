import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

async function findDepartures(query: string, signal: AbortSignal) {
  const flights = await searchFlights(query)
  signal.throwIfAborted()
  return flights.slice(0, 5)
}

export function DepartureSearch() {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    if (!query) return
    const controller = new AbortController()
    findDepartures(query, controller.signal).then(setFlights, () => {})
    return () => controller.abort()
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {query && <Results flights={flights} />}
    </>
  )
}
