import { use, useState } from 'react'
import { UnitContext } from './units'
import { cities, format, type Unit } from './weather'

export function App() {
  const [unit, setUnit] = useState<Unit>('celsius')
  return (
    <UnitContext value={unit}>
      <button onClick={() => setUnit('fahrenheit')}>Show in °F</button>
      {cities.map((city) => <Temperature key={city.name} celsius={city.celsius} />)}
      <CityMap />
    </UnitContext>
  )
}

function Temperature({ celsius }: { celsius: number }) {
  return <p>{format(celsius, use(UnitContext))}</p>
}

/** Draws every city on a map. Slow, and it shows no temperatures. */
function CityMap() {
  return <svg role="img" aria-label="Map of the cities" />
}
