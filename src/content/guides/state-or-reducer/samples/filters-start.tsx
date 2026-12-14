import { useState } from 'react'
import { describe } from './filters'

export function FilterPanel() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [inStock, setInStock] = useState(false)

  return (
    <form>
      <label>Search <input value={search} onChange={(e) => setSearch(e.target.value)} /></label>
      <label>Category <select value={category} onChange={(e) => setCategory(e.target.value)}><option value="all">All</option><option value="shoes">Shoes</option><option value="coats">Coats</option></select></label>
      <label>From <input value={min} onChange={(e) => setMin(e.target.value)} /></label>
      <label>To <input value={max} onChange={(e) => setMax(e.target.value)} /></label>
      <label><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> In stock only</label>
      <p>{describe({ search, category, min, max, inStock })}</p>
    </form>
  )
}
