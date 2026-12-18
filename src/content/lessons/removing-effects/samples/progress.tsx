import { useState } from 'react'
import type { Plan } from './types'

export type Progress = { index: number; done: number }

export function afterSet(plan: Plan, { index, done }: Progress): Progress {
  const exercise = plan.exercises[index]
  if (!exercise) return { index, done }
  return done + 1 < exercise.sets ? { index, done: done + 1 } : { index: index + 1, done: 0 }
}

export const isOver = (plan: Plan, { index }: Progress) => index >= plan.exercises.length

export function Workout({ plan, onFinish }: { plan: Plan; onFinish: (name: string) => void }) {
  const [progress, setProgress] = useState<Progress>({ index: 0, done: 0 })
  const exercise = plan.exercises[progress.index]

  function finishSet() {
    const next = afterSet(plan, progress)
    setProgress(next)
    if (isOver(plan, next)) onFinish(plan.name)
  }

  if (!exercise) return <p>Well done!</p>
  return <button onClick={finishSet}>{exercise.name}: set {progress.done + 1} of {exercise.sets}</button>
}
