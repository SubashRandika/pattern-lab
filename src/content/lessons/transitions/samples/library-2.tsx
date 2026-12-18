import { useState } from 'react'
import { Grid } from './grid'
import { library, matches } from './photos'

export function PhotoLibrary() {
  const [filter, setFilter] = useState('')
  const found = library.filter((p) => matches(p, filter))
  return (
    <>
      <label>Filter <input value={filter} onChange={(e) => setFilter(e.target.value)} /></label>
      <p>Showing {Math.min(6, found.length)} of {found.length}</p>
      <Grid photos={found.slice(0, 6)} filter={filter} />
    </>
  )
}
