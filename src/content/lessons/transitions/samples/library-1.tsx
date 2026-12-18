import { useState } from 'react'
import { Grid } from './grid'
import { library } from './photos'

export function PhotoLibrary() {
  const [filter, setFilter] = useState('')
  return (
    <>
      <label>Filter <input value={filter} onChange={(e) => setFilter(e.target.value)} /></label>
      <Grid photos={library} filter={filter} />
    </>
  )
}
