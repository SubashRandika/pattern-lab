import { useState, useTransition } from 'react'
import { SongList } from './song-list'

export function SongBrowser() {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('')
  const [isPending, startTransition] = useTransition()

  function change(value: string) {
    setText(value)
    startTransition(() => setFilter(value))
  }

  return (
    <>
      <label>Filter songs <input value={text} onChange={(e) => change(e.target.value)} /></label>
      <div aria-busy={isPending}><SongList filter={filter} /></div>
    </>
  )
}
