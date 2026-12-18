import { useState } from 'react'
import { SongList } from './song-list'

export function SongBrowser() {
  const [filter, setFilter] = useState('')
  return (
    <>
      <label>Filter songs <input value={filter} onChange={(e) => setFilter(e.target.value)} /></label>
      <SongList filter={filter} />
    </>
  )
}
