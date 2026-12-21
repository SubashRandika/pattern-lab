import { useEffect, useState } from 'react'
import { readSave, writeSave } from './save'
import type { Store } from './storage'

export function usePuzzle(storage: Store) {
  const [answers, setAnswers] = useState(() => readSave(storage))

  useEffect(() => {
    const timer = setTimeout(() => writeSave(storage, answers), 500)
    return () => clearTimeout(timer)
  }, [storage, answers])

  return { answers, setAnswers }
}
