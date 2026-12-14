import { useReducer } from 'react'
import { describe, none, type Filters } from './filters'

export type Action =
  | { type: 'typed'; field: 'search' | 'min' | 'max'; value: string }
  | { type: 'category_chosen'; category: string }
  | { type: 'stock_toggled' }
  | { type: 'cleared' }

export function filtersReducer(filters: Filters, action: Action): Filters {
  switch (action.type) {
    case 'typed':
      return { ...filters, [action.field]: action.value }
    case 'category_chosen':
      return { ...filters, category: action.category, min: '', max: '' }
    case 'stock_toggled':
      return { ...filters, inStock: !filters.inStock }
    case 'cleared':
      return none
  }
}

export function FilterPanel() {
  const [filters, dispatch] = useReducer(filtersReducer, none)
  const type = (field: 'search' | 'min' | 'max') => (e: { target: { value: string } }) => dispatch({ type: 'typed', field, value: e.target.value })

  return (
    <form>
      <label>Search <input value={filters.search} onChange={type('search')} /></label>
      <label>Category <select value={filters.category} onChange={(e) => dispatch({ type: 'category_chosen', category: e.target.value })}><option value="all">All</option><option value="shoes">Shoes</option><option value="coats">Coats</option></select></label>
      <label>From <input value={filters.min} onChange={type('min')} /></label>
      <label>To <input value={filters.max} onChange={type('max')} /></label>
      <label><input type="checkbox" checked={filters.inStock} onChange={() => dispatch({ type: 'stock_toggled' })} /> In stock only</label>
      <button type="button" onClick={() => dispatch({ type: 'cleared' })}>Clear filters</button>
      <p>{describe(filters)}</p>
    </form>
  )
}
