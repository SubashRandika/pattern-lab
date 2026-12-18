import { useEffect, useState } from 'react'
import type { Plan } from './types'

type WorkoutProps = { plan: Plan; onFinish: (name: string) => void }

export function Workout({ plan, onFinish }: WorkoutProps) {
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(0)
  const [finished, setFinished] = useState(false)
  const exercise = plan.exercises[index]

  useEffect(() => {
    if (exercise && done === exercise.sets) {
      setIndex(index + 1)
      setDone(0)
    }
  }, [exercise, done, index])

  useEffect(() => {
    if (index === plan.exercises.length) setFinished(true)
  }, [index, plan.exercises.length])

  useEffect(() => {
    if (finished) onFinish(plan.name)
  }, [finished, onFinish, plan.name])

  useEffect(() => {
    setIndex(0)
    setDone(0)
  }, [plan])

  function finishSet() {
    setDone(done + 1)
  }

  if (finished || !exercise) return <p>Well done!</p>
  return (
    <section>
      <h2>{exercise.name}</h2>
      <p>Set {done + 1} of {exercise.sets}</p>
      <button onClick={finishSet}>Done</button>
    </section>
  )
}
