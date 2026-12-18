import { useState, useTransition } from 'react'
import { Grid } from './grid'
import { library } from './photos'

export function PhotoLibrary() {
  const [filter, setFilter] = useState('')
  const [isPending, startTransition] = useTransition()
  return (
    <>
      <input value={filter} onChange={(e) => startTransition(() => setFilter(e.target.value))} />
      <div aria-busy={isPending}><Grid photos={library} filter={filter} /></div>
    </>
  )
}
