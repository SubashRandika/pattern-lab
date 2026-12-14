import { useState } from 'react'
import { cities, format, type City, type Unit } from './weather'

export function App() {
  const [unit, setUnit] = useState<Unit>('celsius')
  return (
    <>
      <button onClick={() => setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')}>Show in {unit === 'celsius' ? '°F' : '°C'}</button>
      <Dashboard unit={unit} />
    </>
  )
}

function Dashboard({ unit }: { unit: Unit }) {
  return <main>{cities.map((city) => <CityCard key={city.name} city={city} unit={unit} />)}</main>
}

function CityCard({ city, unit }: { city: City; unit: Unit }) {
  return <section aria-label={city.name}><h2>{city.name}</h2><Temperature celsius={city.celsius} unit={unit} /></section>
}

function Temperature({ celsius, unit }: { celsius: number; unit: Unit }) {
  return <p>{format(celsius, unit)}</p>
}
