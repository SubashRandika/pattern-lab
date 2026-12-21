import { clues } from './clues'
import type { Store } from './storage'
import { usePuzzle } from './use-puzzle'

export function Crossword({ storage, delay }: { storage: Store; delay?: number }) {
  const { answers, fillIn, failed } = usePuzzle(storage, delay)
  return (
    <div>
      {clues.map(({ id, text }) => (
        <p key={id}><label>{text} <input value={answers[id] ?? ''} onChange={(event) => fillIn(id, event.target.value.toUpperCase())} /></label></p>
      ))}
      <p role="status">{failed ? 'Not saved. This browser cannot keep your puzzle, so do not close the page.' : ''}</p>
    </div>
  )
}
