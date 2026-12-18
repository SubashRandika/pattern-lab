import { useCallback, useEffect, useState } from 'react'
import { fullBody, legs } from './plans'
import type { Plan } from './types'

function Workout({ plan, onFinish }: { plan: Plan; onFinish: (name: string) => void }) {
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(0)
  const [finished, setFinished] = useState(false)
  const exercise = plan.exercises[index]
  console.log('Workout runs:', exercise?.name ?? 'the end', 'set', done + 1)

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

export function PlanPage() {
  const [plan, setPlan] = useState(fullBody)
  const [saved, setSaved] = useState<string[]>([])
  const save = useCallback((name: string) => setSaved((list) => [...list, name]), [])

  return (
    <>
      <label>
        Plan
        <select value={plan.name} onChange={(event) => setPlan(event.target.value === legs.name ? legs : fullBody)}>
          <option>{fullBody.name}</option>
          <option>{legs.name}</option>
        </select>
      </label>
      <Workout plan={plan} onFinish={save} />
      <p>Saved: {saved.join(', ') || 'nothing yet'}</p>
    </>
  )
}
