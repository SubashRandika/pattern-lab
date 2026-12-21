import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Crossword, type Store } from './crossword'

// This preview has no localStorage, so the save is kept in a variable.
const values: Record<string, string> = {}
const storage: Store = {
  getItem: (key) => values[key] ?? null,
  setItem: (key, value) => {
    console.log('Saved', value)
    values[key] = value
  },
}

export function App() {
  const [open, setOpen] = useState(true)

  /** Closes the puzzle, and opens it as a new visit would. */
  function openAgain(crossword?: string) {
    flushSync(() => setOpen(false))
    if (crossword) values.crossword = crossword
    setOpen(true)
  }

  return (
    <div>
      {open && <Crossword storage={storage} />}
      <button onClick={() => openAgain()}>Open the app again</button>
      <button onClick={() => openAgain('["DAY","PEN",""]')}>Open it with an old save</button>
    </div>
  )
}
