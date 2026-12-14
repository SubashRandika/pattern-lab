import { useMemo, useState } from 'react'
import { names } from './products'
import { rank } from './rank'

export function ProductSearch() {
  const [query, setQuery] = useState('')
  const found = useMemo(() => rank(names, query), [query])
  return (
    <>
      <label>Search products <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <ul>{found.map((name) => <li key={name}>{name}</li>)}</ul>
    </>
  )
}
