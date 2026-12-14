import { useReducer } from 'react'
import { createPlayer, playerReducer } from './reducer'
import { songs } from './songs'

export function Controls() {
  const [state, dispatch] = useReducer(playerReducer, songs, createPlayer)
  return (
    <>
      <button onClick={() => dispatch({ type: 'toggled' })}>{state.playing ? '❚❚' : '▶'}</button>
      <button onClick={() => dispatch({ type: 'skipped' })}>⏭</button>
    </>
  )
}
