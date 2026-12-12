import { useEffect, useState } from 'react'

const cities: Record<string, string[]> = { France: ['Paris', 'Lyon'], Italy: ['Rome', 'Milan'] }

export function Address() {
  const [country, setCountry] = useState('France')
  const [list, setList] = useState(cities.France!)
  const [city, setCity] = useState('Paris')
  useEffect(() => setList(cities[country]!), [country])
  useEffect(() => setCity(list[0]!), [list])
  return <><button onClick={() => setCountry('Italy')}>Italy</button><p>{city} in {country}</p></>
}
