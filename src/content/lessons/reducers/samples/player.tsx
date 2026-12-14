import { useReducer } from 'react'
import { Queue } from './queue'
import { createPlayer, playerReducer } from './reducer'
import { songs as all, type Song } from './songs'

export function Player({ songs = all }: { songs?: Song[] }) {
  const [state, dispatch] = useReducer(playerReducer, songs, createPlayer)
  const current = state.queue.find((song) => song.id === state.currentId)

  return (
    <>
      <p>{current ? `${state.playing ? 'Playing' : 'Paused'}: ${current.title}` : 'Nothing to play'}</p>
      <button onClick={() => dispatch({ type: 'toggled' })}>{state.playing ? 'Pause' : 'Play'}</button>
      <button onClick={() => dispatch({ type: 'skipped' })}>Next</button>
      <audio onEnded={() => dispatch({ type: 'ended' })} />
      <Queue queue={state.queue} currentId={state.currentId} dispatch={dispatch} />
    </>
  )
}
