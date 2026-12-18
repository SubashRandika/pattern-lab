import { useState } from 'react'
import type { Plan } from './types'

type WorkoutProps = { plan: Plan; onFinish: (name: string) => void }

export function Workout({ plan, onFinish }: WorkoutProps) {
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(0)
  const exercise = plan.exercises[index]

  function finishSet() {
    if (!exercise) return
    if (done + 1 < exercise.sets) {
      setDone(done + 1)
      return
    }
    setDone(0)
    setIndex(index + 1)
    if (index + 1 === plan.exercises.length) onFinish(plan.name)
  }

  if (!exercise) return <p>Well done!</p>
  return (
    <section>
      <h2>{exercise.name}</h2>
      <p>Set {done + 1} of {exercise.sets}</p>
      <button onClick={finishSet}>Done</button>
    </section>
  )
}
