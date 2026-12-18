import { useState } from 'react'
import type { Exercise } from './types'

export function Sets({ exercise }: { exercise: Exercise }) {
  const [done, setDone] = useState(0)
  const [last, setLast] = useState(exercise)

  if (exercise !== last) {
    setLast(exercise)
    setDone(0)
  }

  return <button onClick={() => setDone(done + 1)}>{exercise.name}: {done} of {exercise.sets}</button>
}

export function Today({ exercise }: { exercise: Exercise }) {
  return <Sets exercise={exercise} />
}
