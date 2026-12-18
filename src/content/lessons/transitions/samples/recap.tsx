import { useState, useTransition } from 'react'
import { Grid } from './grid'
import { library } from './photos'

export function PhotoLibrary() {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('')
  const [isPending, startTransition] = useTransition()

  function change(value: string) {
    setText(value) // urgent
    startTransition(() => setFilter(value)) // can wait, and be dropped
  }

  return (
    <>
      <label>Filter <input value={text} onChange={(e) => change(e.target.value)} /></label>
      <div aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
        <Grid photos={library} filter={filter} />
      </div>
    </>
  )
}
