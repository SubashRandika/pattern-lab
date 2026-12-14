import { useReducer } from 'react'
import { songs, type Song } from './songs'

type Action = { type: 'shuffled'; order: Song[] }

export function queueReducer(queue: Song[], action: Action): Song[] {
  switch (action.type) {
    case 'shuffled':
      return action.order
  }
}

const shuffle = (queue: Song[]) => [...queue].sort(() => Math.random() - 0.5)

export function Queue() {
  const [queue, dispatch] = useReducer(queueReducer, songs)
  return (
    <>
      <button onClick={() => dispatch({ type: 'shuffled', order: shuffle(queue) })}>Shuffle</button>
      <ol>{queue.map((song) => <li key={song.id}>{song.title}</li>)}</ol>
    </>
  )
}
