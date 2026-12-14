import { useReducer, useState } from 'react'
import { describe, none } from './filters'
import { filtersReducer } from './filters-reducer'

/** On a phone, the panel can be folded away. That changes nothing about the filters. */
export function FilterPanel() {
  const [filters, dispatch] = useReducer(filtersReducer, none)
  const [open, setOpen] = useState(true)

  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Filters</button>
      {open && (
        <form>
          <label>Category <select value={filters.category} onChange={(e) => dispatch({ type: 'category_chosen', category: e.target.value })}><option value="all">All</option><option value="shoes">Shoes</option><option value="coats">Coats</option></select></label>
          <label>From <input value={filters.min} onChange={(e) => dispatch({ type: 'typed', field: 'min', value: e.target.value })} /></label>
          <button type="button" onClick={() => dispatch({ type: 'cleared' })}>Clear filters</button>
        </form>
      )}
      <p>{describe(filters)}</p>
    </>
  )
}
