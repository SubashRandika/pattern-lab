import { useState } from 'react'
import { countries } from './countries'

export function CountryPicker() {
  const [query, setQuery] = useState('')
  const found = countries.filter((country) => country.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <label>Country <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <ul>{found.map((country) => <li key={country}>{country}</li>)}</ul>
    </>
  )
}
