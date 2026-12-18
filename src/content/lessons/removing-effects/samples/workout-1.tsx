import { useEffect, useState } from 'react'
import type { Plan } from './types'

export function Workout({ plan }: { plan: Plan }) {
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(0)
  const exercise = plan.exercises[index]

  useEffect(() => {
    if (exercise && done === exercise.sets) {
      setIndex(index + 1)
      setDone(0)
    }
  }, [exercise, done, index])

  function finishSet() {
    setDone(done + 1)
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
