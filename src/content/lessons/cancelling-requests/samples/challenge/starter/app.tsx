import { createDepartureSearch, type Flight, type Search } from './departure-search'

const departures: Flight[] = [
  { id: 'BA117', to: 'London Heathrow', time: '09:40' },
  { id: 'TP431', to: 'Lisbon', time: '11:05' },
  { id: 'SK311', to: 'Oslo', time: '14:55' },
]

/** A slow server that stops when the signal aborts, and says so in the console. */
const searchFlights: Search = (query, { signal }) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(departures.filter((f) => f.to.toLowerCase().startsWith(query.toLowerCase()))), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      console.log(`Stopped the search for “${query}”`)
      reject(signal.reason)
    })
  })

const DepartureSearch = createDepartureSearch(searchFlights)

export function App() {
  return <DepartureSearch />
}
