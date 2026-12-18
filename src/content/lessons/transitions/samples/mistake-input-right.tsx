import { useState, useTransition } from 'react'
import { Grid } from './grid'
import { library, type Photo } from './photos'

export function PhotoLibrary({ photos = library }: { photos?: Photo[] }) {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('')
  const [, startTransition] = useTransition()
  function change(value: string) {
    setText(value)
    startTransition(() => setFilter(value))
  }
  return (
    <>
      <label>Filter <input value={text} onChange={(e) => change(e.target.value)} /></label>
      <Grid photos={photos} filter={filter} />
    </>
  )
}
