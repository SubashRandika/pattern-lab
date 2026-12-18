import { useState, useTransition } from 'react'
import { Grid } from './grid'
import { library, type Photo } from './photos'

export function PhotoLibrary({ photos = library }: { photos?: Photo[] }) {
  const [filter, setFilter] = useState('')
  const [, startTransition] = useTransition()
  return (
    <>
      <label>Filter <input value={filter} onChange={(e) => startTransition(() => setFilter(e.target.value))} /></label>
      <Grid photos={photos} filter={filter} />
    </>
  )
}
