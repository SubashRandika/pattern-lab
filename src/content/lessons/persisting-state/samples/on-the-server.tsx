import { useSyncExternalStore } from 'react'
import { Crossword } from './crossword'
import { browserStorage } from './storage'

const never = () => () => {}

/** False on the server and in the first render in the browser, and true right after it. */
const useInBrowser = () => useSyncExternalStore(never, () => true, () => false)

export function CrosswordPage() {
  const inBrowser = useInBrowser()
  return (
    <main>
      <h1>Crossword</h1>
      {inBrowser ? <Crossword storage={browserStorage} /> : <p>Opening your puzzle…</p>}
    </main>
  )
}
