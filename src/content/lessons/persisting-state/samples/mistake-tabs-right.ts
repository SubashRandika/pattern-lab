import { useState } from 'react'
import { readSave, writeSave } from './save'
import type { Store } from './storage'

export function usePuzzle(storage: Store) {
  const [answers, setAnswers] = useState(() => readSave(storage))

  function fillIn(id: string, text: string) {
    setAnswers({ ...answers, [id]: text })
    writeSave(storage, { [id]: text }) // adds this change to what is saved now
  }
  return { answers, fillIn }
}
