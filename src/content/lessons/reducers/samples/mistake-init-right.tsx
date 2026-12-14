import { useReducer, useState } from 'react'
import { playerReducer, type Player as State } from './reducer'
import type { Song } from './songs'

type Props = { songs: Song[]; create: (songs: Song[]) => State }

export function Player({ songs, create }: Props) {
  const [state, dispatch] = useReducer(playerReducer, songs, create)
  const [volume, setVolume] = useState(5)

  return (
    <>
      <button onClick={() => dispatch({ type: 'toggled' })}>{state.playing ? 'Pause' : 'Play'}</button>
      <button onClick={() => setVolume(volume + 1)}>Volume: {volume}</button>
    </>
  )
}
