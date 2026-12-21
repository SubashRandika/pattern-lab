import { useState } from 'react'
import type { Answers } from './clues'
import { readSave, saveKey } from './save'
import type { Store } from './storage'

export function usePuzzle(storage: Store) {
  const [answers, setAnswers] = useState(() => readSave(storage))

  function fillIn(id: string, text: string) {
    const all: Answers = { ...answers, [id]: text }
    setAnswers(all)
    storage.setItem(saveKey, JSON.stringify({ version: 2, answers: all }))
  }
  return { answers, fillIn }
}
