import { useLayoutEffect, useState } from 'react'
import type { Exercise } from './types'

type SetsProps = { exercise: Exercise; onNext: () => void }

export function Sets({ exercise, onNext }: SetsProps) {
  const [done, setDone] = useState(0)

  useLayoutEffect(() => {
    if (done === exercise.sets) {
      setDone(0)
      onNext()
    }
  }, [done, exercise.sets, onNext])

  return <button onClick={() => setDone(done + 1)}>Set {done + 1} of {exercise.sets}</button>
}
