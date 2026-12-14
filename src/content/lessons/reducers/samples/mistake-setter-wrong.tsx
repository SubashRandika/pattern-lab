import { useReducer } from 'react'
import { createPlayer, type Player as State } from './reducer'
import { songs } from './songs'

const setReducer = (state: State, changes: Partial<State>): State => ({ ...state, ...changes })

export function Player() {
  const [state, set] = useReducer(setReducer, songs, createPlayer)
  const current = state.queue.find((song) => song.id === state.currentId)

  return (
    <>
      <p>{current ? `${state.playing ? 'Playing' : 'Paused'}: ${current.title}` : 'Nothing to play'}</p>
      <button onClick={() => set({ playing: !state.playing })}>{state.playing ? 'Pause' : 'Play'}</button>
      {state.queue.map((song) => (
        <button key={song.id} onClick={() => set({ queue: state.queue.filter((s) => s.id !== song.id) })}>Remove {song.title}</button>
      ))}
    </>
  )
}
