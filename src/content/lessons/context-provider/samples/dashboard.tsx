import { use } from 'react'
import { UnitContext, UnitProvider, useSetUnit } from './units'
import { cities, format, type City } from './weather'

export function App() {
  return (
    <UnitProvider>
      <Header />
      <Dashboard />
    </UnitProvider>
  )
}

function Header() {
  return <header><h1>Weather</h1><UnitSwitch /></header>
}

function UnitSwitch() {
  const unit = use(UnitContext)
  const setUnit = useSetUnit()
  return <button onClick={() => setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')}>Show in {unit === 'celsius' ? '°F' : '°C'}</button>
}

function Dashboard() {
  return <main>{cities.map((city) => <CityCard key={city.name} city={city} />)}</main>
}

function CityCard({ city }: { city: City }) {
  return <section aria-label={city.name}><h2>{city.name}</h2><Temperature celsius={city.celsius} /></section>
}

function Temperature({ celsius }: { celsius: number }) {
  const unit = use(UnitContext)
  return <p>{format(celsius, unit)}</p>
}
