import { useState } from 'react'
import { cities, format, type City, type Unit } from './weather'

type Change = (unit: Unit) => void

export function App() {
  const [unit, setUnit] = useState<Unit>('celsius')
  return (
    <>
      <Header unit={unit} setUnit={setUnit} />
      <Dashboard unit={unit} />
    </>
  )
}

function Header({ unit, setUnit }: { unit: Unit; setUnit: Change }) {
  return <header><h1>Weather</h1><UnitSwitch unit={unit} setUnit={setUnit} /></header>
}

function UnitSwitch({ unit, setUnit }: { unit: Unit; setUnit: Change }) {
  return <button onClick={() => setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')}>Show in {unit === 'celsius' ? '°F' : '°C'}</button>
}

function Dashboard({ unit }: { unit: Unit }) {
  return <main>{cities.map((city) => <CityCard key={city.name} city={city} unit={unit} />)}</main>
}

function CityCard({ city, unit }: { city: City; unit: Unit }) {
  return (
    <section aria-label={city.name}>
      <h2>{city.name}</h2>
      <Temperature celsius={city.celsius} unit={unit} />
      <Forecast celsius={city.tomorrow} />
    </section>
  )
}

function Temperature({ celsius, unit }: { celsius: number; unit: Unit }) {
  return <p>{format(celsius, unit)}</p>
}

function Forecast({ celsius, unit = 'celsius' }: { celsius: number; unit?: Unit }) {
  return <p>Tomorrow: {format(celsius, unit)}</p>
}
