import { useReducer } from 'react'
import { createPlayer, playerReducer } from './reducer'
import { songs } from './songs'

export function Controls() {
  const [state, dispatch] = useReducer(playerReducer, songs, createPlayer)
  return (
    <>
      <button aria-label={state.playing ? 'Pause' : 'Play'} onClick={() => dispatch({ type: 'toggled' })}>{state.playing ? '❚❚' : '▶'}</button>
      <button aria-label="Next song" onClick={() => dispatch({ type: 'skipped' })}>⏭</button>
    </>
  )
}
