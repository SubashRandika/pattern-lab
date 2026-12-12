import { useState } from 'react'

const cities: Record<string, string[]> = { France: ['Paris', 'Lyon'], Italy: ['Rome', 'Milan'] }

export function Address() {
  const [country, setCountry] = useState('France')
  const [city, setCity] = useState('Paris')
  const choose = (next: string) => {
    setCountry(next)
    setCity(cities[next]![0]!)
  }
  return <><button onClick={() => choose('Italy')}>Italy</button><p>{city} in {country}</p></>
}
