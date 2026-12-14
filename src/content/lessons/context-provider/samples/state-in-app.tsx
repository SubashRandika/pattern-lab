import { createContext, use, useState } from 'react'
import { cities, format, type City, type Unit } from './weather'

const UnitContext = createContext<Unit>('celsius')
const SetUnitContext = createContext<((unit: Unit) => void) | null>(null)

export function App() {
  const [unit, setUnit] = useState<Unit>('celsius')
  return (
    <UnitContext value={unit}>
      <SetUnitContext value={setUnit}>
        <header><h1>Weather</h1><UnitSwitch /></header>
        <main>{cities.map((city) => <CityCard key={city.name} city={city} />)}</main>
      </SetUnitContext>
    </UnitContext>
  )
}

function UnitSwitch() {
  const unit = use(UnitContext)
  const setUnit = use(SetUnitContext)
  return <button onClick={() => setUnit?.(unit === 'celsius' ? 'fahrenheit' : 'celsius')}>Show in {unit === 'celsius' ? '°F' : '°C'}</button>
}

function CityCard({ city }: { city: City }) {
  return <section aria-label={city.name}><h2>{city.name}</h2><Temperature celsius={city.celsius} /></section>
}

function Temperature({ celsius }: { celsius: number }) {
  return <p>{format(celsius, use(UnitContext))}</p>
}
