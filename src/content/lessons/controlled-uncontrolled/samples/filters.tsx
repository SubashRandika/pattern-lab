import { useState } from 'react'

const products = [{ name: 'Desk', stars: 3 }, { name: 'Lamp', stars: 2 }, { name: 'Desk mat', stars: 1 }]
const everything = { text: '', stars: 1 }

export function Products() {
  const [filter, setFilter] = useState(everything)
  const found = products.filter((p) => p.name.toLowerCase().includes(filter.text.toLowerCase()) && p.stars >= filter.stars)
  return (
    <>
      <label>Search <input value={filter.text} onChange={(event) => setFilter({ ...filter, text: event.target.value })} /></label>
      <label>
        Rating{' '}
        <select value={filter.stars} onChange={(event) => setFilter({ ...filter, stars: Number(event.target.value) })}>
          <option value={1}>1 or more</option>
          <option value={2}>2 or more</option>
          <option value={3}>3</option>
        </select>
      </label>
      <button onClick={() => setFilter(everything)}>Clear filters</button>
      <ul>{found.map((p) => <li key={p.name}>{p.name}</li>)}</ul>
    </>
  )
}
