import { useEffect, useState } from 'react'
import type { Store } from './storage'

const clues = ['Not the night (3)', 'You write with it (3)', 'Frozen water (3)']

export function Crossword({ storage }: { storage: Store }) {
  const [answers, setAnswers] = useState<string[]>(() => JSON.parse(storage.getItem('crossword') ?? '["","",""]'))
  useEffect(() => storage.setItem('crossword', JSON.stringify(answers)), [storage, answers])

  return clues.map((clue, i) => (
    <label key={clue}>{clue} <input value={answers[i]} onChange={(event) => setAnswers(answers.with(i, event.target.value))} /></label>
  ))
}
