import { useState, type ReactNode } from 'react'

/** A panel that slides out of view and stays in the page. While it is closed, `inert` keeps its fields out of reach. */
export function FiltersPanel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>Filters</button>
      <aside aria-label="Filters" inert={!open} style={{ transform: open ? 'none' : 'translateX(100%)', transition: 'transform 0.2s' }}>
        {children}
      </aside>
    </div>
  )
}
