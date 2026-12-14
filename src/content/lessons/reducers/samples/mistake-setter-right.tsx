import { useReducer } from 'react'
import { createPlayer, playerReducer } from './reducer'
import { songs } from './songs'

export function Player() {
  const [state, dispatch] = useReducer(playerReducer, songs, createPlayer)
  const current = state.queue.find((song) => song.id === state.currentId)

  return (
    <>
      <p>{current ? `${state.playing ? 'Playing' : 'Paused'}: ${current.title}` : 'Nothing to play'}</p>
      <button onClick={() => dispatch({ type: 'toggled' })}>{state.playing ? 'Pause' : 'Play'}</button>
      {state.queue.map((song) => (
        <button key={song.id} onClick={() => dispatch({ type: 'removed', id: song.id })}>Remove {song.title}</button>
      ))}
    </>
  )
}
