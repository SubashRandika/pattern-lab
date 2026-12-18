import { useState } from 'react'
import type { Plan } from './types'

export function Workout({ plan, onFinish }: { plan: Plan; onFinish: () => void }) {
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(0)
  const exercise = plan.exercises[index]

  function finishSet() {
    if (!exercise) return
    if (done + 1 < exercise.sets) return setDone(done + 1)
    setDone(0)
    setIndex(index + 1)
    if (index + 1 === plan.exercises.length) onFinish()
  }

  if (!exercise) return <p>Well done!</p>
  return <button onClick={finishSet}>{exercise.name}: set {done + 1} of {exercise.sets}</button>
}

export function PlanPage({ plan }: { plan: Plan }) {
  return <Workout key={plan.name} plan={plan} onFinish={() => console.log('Saved')} />
}
