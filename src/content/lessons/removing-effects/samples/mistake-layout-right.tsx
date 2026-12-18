import { useState } from 'react'
import type { Exercise } from './types'

type SetsProps = { exercise: Exercise; onNext: () => void }

export function Sets({ exercise, onNext }: SetsProps) {
  const [done, setDone] = useState(0)

  function finishSet() {
    if (done + 1 < exercise.sets) return setDone(done + 1)
    setDone(0)
    onNext()
  }

  return <button onClick={finishSet}>Set {done + 1} of {exercise.sets}</button>
}
