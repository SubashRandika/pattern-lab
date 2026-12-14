import { createContext, use } from 'react'
import { cities, format, type City, type Unit } from './weather'

const UnitContext = createContext<Unit>('celsius')

export function App() {
  return (
    <UnitContext value="fahrenheit">
      <main>{cities.map((city) => <CityCard key={city.name} city={city} />)}</main>
    </UnitContext>
  )
}

function CityCard({ city }: { city: City }) {
  return <section aria-label={city.name}><h2>{city.name}</h2><Temperature celsius={city.celsius} /></section>
}

function Temperature({ celsius }: { celsius: number }) {
  const unit = use(UnitContext)
  return <p>{format(celsius, unit)}</p>
}
