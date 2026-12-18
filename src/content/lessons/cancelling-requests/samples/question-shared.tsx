import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'

const controller = new AbortController()

export function DepartureSearch() {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    if (!query) return
    searchFlights(query, { signal: controller.signal }).then(setFlights, () => {})
    return () => controller.abort()
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <p>{flights.length} departures</p>
    </>
  )
}
