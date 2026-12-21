import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Crossword } from './crossword'
import { pretendStorage } from './storage'

const storage = pretendStorage()

export function App() {
  const [open, setOpen] = useState(true)
  const [saved, setSaved] = useState('')

  /** Closes the puzzle, which saves what still waits, and opens it as a new visit would. */
  function openAgain(crossword?: string) {
    flushSync(() => setOpen(false))
    if (crossword) storage.values = { crossword }
    setOpen(true)
  }

  return (
    <div>
      {open && <Crossword storage={storage} />}
      <button type="button" onClick={() => openAgain()}>Open the app again</button>
      <button type="button" onClick={() => openAgain('["DAY","PEN",""]')}>Open it with an old save</button>
      <button type="button" onClick={() => openAgain('{oops')}>Open it with a broken save</button>
      <label><input type="checkbox" onChange={(event) => { storage.full = event.target.checked }} /> The storage is full</label>
      <button type="button" onClick={() => setSaved(storage.getItem('crossword') ?? 'nothing')}>What is saved?</button>
      <pre>{saved}</pre>
    </div>
  )
}
