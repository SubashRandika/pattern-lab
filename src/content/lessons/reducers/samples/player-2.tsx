import { useState } from 'react'
import { songs } from './songs'

export function Player() {
  const [queue] = useState(songs)
  const [currentId, setCurrentId] = useState(songs[0]?.id ?? null)
  const [playing, setPlaying] = useState(false)

  const current = queue.find((song) => song.id === currentId)

  const skip = () => {
    const next = queue[queue.findIndex((song) => song.id === currentId) + 1] ?? queue[0]
    setCurrentId(next?.id ?? null)
  }
  const ended = () => {
    const next = queue[queue.findIndex((song) => song.id === currentId) + 1]
    if (next) setCurrentId(next.id)
    else setPlaying(false)
  }

  return (
    <>
      <p>{current ? `${playing ? 'Playing' : 'Paused'}: ${current.title}` : 'Nothing to play'}</p>
      <button onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
      <button onClick={skip}>Next</button>
      <audio onEnded={ended} />
    </>
  )
}
