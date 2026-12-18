import { memo } from 'react'
import { drawSlowly, matching, type Song } from './songs'

function SongRow({ song }: { song: Song }) {
  drawSlowly()
  return <li>{song.title}, {song.artist}</li>
}

export const SongList = memo(function SongList({ filter, label = 'Songs' }: { filter: string; label?: string }) {
  return <ul aria-label={label}>{matching(filter).map((s) => <SongRow key={s.id} song={s} />)}</ul>
})
