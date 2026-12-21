import { useEffect, useState } from 'react'

export type Store = Pick<Storage, 'getItem' | 'setItem'>
type Answers = Record<string, string>

const clues = [
  { id: '1a', text: '1 across: Not the night (3)' },
  { id: '2d', text: '2 down: You write with it (3)' },
  { id: '3a', text: '3 across: Frozen water (3)' },
]
const saveKey = 'crossword'

export function Crossword({ storage, delay = 500 }: { storage: Store; delay?: number }) {
  const [answers, setAnswers] = useState<Answers>(() => JSON.parse(storage.getItem(saveKey) ?? '{"answers":{}}').answers)

  // It should wait `delay` milliseconds after the last change.
  useEffect(() => {
    storage.setItem(saveKey, JSON.stringify({ version: 2, answers }))
  }, [storage, answers, delay])

  return (
    <div>
      {clues.map(({ id, text }) => (
        <p key={id}><label>{text} <input value={answers[id] ?? ''} onChange={(event) => setAnswers({ ...answers, [id]: event.target.value })} /></label></p>
      ))}
      <p role="status"></p>
    </div>
  )
}
