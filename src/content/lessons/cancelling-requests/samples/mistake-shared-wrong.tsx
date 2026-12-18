import { useEffect, useRef, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

export function DepartureSearch() {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])
  const controller = useRef(new AbortController())

  useEffect(() => {
    if (!query) return
    const shared = controller.current
    searchFlights(query, { signal: shared.signal }).then(setFlights, () => {})
    return () => shared.abort()
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {query && <Results flights={flights} />}
    </>
  )
}
