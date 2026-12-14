import type { Dispatch } from 'react'
import type { Action } from './reducer'
import type { Song } from './songs'

type Props = { queue: Song[]; currentId: string | null; dispatch: Dispatch<Action> }

export function Queue({ queue, currentId, dispatch }: Props) {
  return (
    <ol>
      {queue.map((song) => (
        <li key={song.id}>
          <button aria-current={song.id === currentId ? 'true' : undefined} onClick={() => dispatch({ type: 'chosen', id: song.id })}>{song.title}</button>
          <button onClick={() => dispatch({ type: 'removed', id: song.id })}>Remove {song.title}</button>
        </li>
      ))}
    </ol>
  )
}
