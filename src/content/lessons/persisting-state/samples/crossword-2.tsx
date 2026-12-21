import { useEffect, useState } from 'react'
import { clues, type Answers } from './clues'
import type { Store } from './storage'

export function Crossword({ storage }: { storage: Store }) {
  const [save, setSave] = useState<{ answers: Answers }>(() => JSON.parse(storage.getItem('crossword') ?? '{"answers":{}}'))
  useEffect(() => storage.setItem('crossword', JSON.stringify(save)), [storage, save])

  const fillIn = (id: string, text: string) => setSave({ answers: { ...save.answers, [id]: text } })
  return clues.map(({ id, text }) => (
    <label key={id}>{text} <input value={save.answers[id] ?? ''} onChange={(event) => fillIn(id, event.target.value)} /></label>
  ))
}
