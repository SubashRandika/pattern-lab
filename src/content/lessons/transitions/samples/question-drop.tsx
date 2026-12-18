import { useState, useTransition } from 'react'
import { Grid } from './grid'

const photos = [{ id: 1, title: 'Beach at dawn' }, { id: 2, title: 'Boat at dusk' }, { id: 3, title: 'Castle at dawn' }]

export function PhotoLibrary() {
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
