import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

export function DepartureSearch() {
  const [query, setQuery] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    if (!query) return
    let current = true
    const pause = setTimeout(() => {
      searchFlights(query).then((found) => { if (current) setFlights(found) })
    }, 300)
    return () => {
      current = false
      clearTimeout(pause)
    }
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {query && <Results flights={flights} />}
    </>
  )
}
