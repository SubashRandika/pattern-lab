import type { Flight } from './flights'

export function Results({ flights }: { flights: Flight[] }) {
  if (flights.length === 0) return <p>No departures.</p>
  return (
    <ul aria-label="Departures">
      {flights.map((f) => <li key={f.id}>{f.time} {f.to}, gate {f.gate}</li>)}
    </ul>
  )
}
