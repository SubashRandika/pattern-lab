import { memo, useState, useTransition } from 'react'
import { drawSlowly, library, matches, type Photo } from './photos'

const Grid = memo(function Grid({ photos, filter }: { photos: Photo[]; filter: string }) {
  const tiles = photos.filter((p) => matches(p, filter)).map((p) => {
    drawSlowly()
    return <li key={p.id}>{p.title}</li>
  })
  return <ul aria-label="Photos">{tiles}</ul>
})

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
      <Grid photos={library} filter={filter} />
    </>
  )
}
