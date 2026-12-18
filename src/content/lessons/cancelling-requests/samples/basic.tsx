import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

export function DepartureSearch() {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    if (!query) return
    const controller = new AbortController()
    searchFlights(query, { signal: controller.signal }).then(setFlights, (error: unknown) => {
      if (!controller.signal.aborted) console.error(error)
    })
    return () => controller.abort()
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {query && <Results flights={flights} />}
    </>
  )
}
