import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

export function DepartureSearch() {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    if (!query) return
    const controller = new AbortController() // a new one for each search
    searchFlights(query, { signal: controller.signal }).then(setFlights, (reason: unknown) => {
      if (!controller.signal.aborted) console.error(reason) // a stopped search is not an error
    })
    return () => controller.abort() // the next letter, or leaving, stops it
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {query && <Results flights={flights} />}
    </>
  )
}
