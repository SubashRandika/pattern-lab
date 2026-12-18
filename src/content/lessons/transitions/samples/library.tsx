import { useState, useTransition } from 'react'
import { Grid } from './grid'
import { library, type Photo } from './photos'

export function PhotoLibrary({ photos = library }: { photos?: Photo[] }) {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('')
  const [isPending, startTransition] = useTransition()

  function change(value: string) {
    setText(value) // urgent: the field shows the letter at once
    startTransition(() => setFilter(value)) // not urgent: a newer key can drop it
  }

  return (
    <>
      <label>Filter <input value={text} onChange={(e) => change(e.target.value)} /></label>
      <p role="status">{isPending ? 'Updating the photos…' : ''}</p>
      <div aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
        <Grid photos={photos} filter={filter} />
      </div>
    </>
  )
}
