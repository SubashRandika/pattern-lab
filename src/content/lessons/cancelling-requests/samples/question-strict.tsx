import { useEffect, useState } from 'react'
import { searchFlights, type Flight } from './flights'
import { Results } from './results'

export function DepartureSearch({ initial }: { initial: string }) {
  const [query, setQuery] = useState(initial)
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    const controller = new AbortController()
    searchFlights(query, { signal: controller.signal }).then(setFlights, () => {})
    return () => controller.abort()
  }, [query])

  return (
    <>
      <label>Destination <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <Results flights={flights} />
    </>
  )
}
