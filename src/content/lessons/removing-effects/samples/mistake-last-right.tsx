import { useState } from 'react'
import type { Exercise } from './types'

export function Sets({ exercise }: { exercise: Exercise }) {
  const [done, setDone] = useState(0)

  return <button onClick={() => setDone(done + 1)}>{exercise.name}: {done} of {exercise.sets}</button>
}

export function Today({ exercise }: { exercise: Exercise }) {
  return <Sets key={exercise.name} exercise={exercise} />
}
