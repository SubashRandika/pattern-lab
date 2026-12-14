import { useReducer } from 'react'
import { createPlayer, playerReducer } from './reducer'
import { songs } from './songs'
import { undoable } from './undoable'

const historyReducer = undoable(playerReducer)

export function QueueEditor() {
  const [history, dispatch] = useReducer(historyReducer, { past: [], present: createPlayer(songs), future: [] })
  const { queue } = history.present

  return (
    <>
      {queue.map((song) => <button key={song.id} onClick={() => dispatch({ type: 'removed', id: song.id })}>Remove {song.title}</button>)}
      <button disabled={history.past.length === 0} onClick={() => dispatch({ type: 'undone' })}>Undo</button>
      <button disabled={history.future.length === 0} onClick={() => dispatch({ type: 'redone' })}>Redo</button>
      <p>{queue.length} songs</p>
    </>
  )
}
