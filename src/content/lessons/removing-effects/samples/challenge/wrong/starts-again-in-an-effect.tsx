import { useEffect, useState } from 'react'

export type Exercise = { name: string; sets: number }
export type Plan = { name: string; exercises: Exercise[] }
type SessionProps = { plan: Plan; onFinish: (sets: number) => void }

export function Session({ plan, onFinish }: SessionProps) {
  const [rest, setRest] = useState(60)
  return (
    <section>
      <Steps plan={plan} rest={rest} onFinish={onFinish} />
      <label>
        Rest
        <select value={rest} onChange={(event) => setRest(Number(event.target.value))}>
          <option value={30}>30 s</option>
          <option value={60}>60 s</option>
          <option value={90}>90 s</option>
        </select>
      </label>
    </section>
  )
}

function Steps({ plan, rest, onFinish }: SessionProps & { rest: number }) {
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(0)
  const [sets, setSets] = useState(0)
  const exercise = plan.exercises[index]
  const over = !exercise

  useEffect(() => {
    setIndex(0)
    setDone(0)
    setSets(0)
  }, [plan])

  useEffect(() => {
    if (over) return
    const lock = navigator.wakeLock.request('screen').catch(() => null)
    return () => {
      lock.then((sentinel) => sentinel?.release())
    }
  }, [over])

  function moveOn(total: number) {
    setIndex(index + 1)
    setDone(0)
    setSets(total)
    if (index + 1 === plan.exercises.length) onFinish(total)
  }

  function finishSet() {
    if (!exercise) return
    if (done + 1 < exercise.sets) {
      setDone(done + 1)
      setSets(sets + 1)
    } else {
      moveOn(sets + 1)
    }
  }

  if (!exercise) return <p>Well done! Sets done: {sets}.</p>
  return (
    <>
      <h2>{exercise.name}</h2>
      <p>Set {done + 1} of {exercise.sets}, then rest {rest} s</p>
      <button onClick={finishSet}>Done</button>
      <button onClick={() => moveOn(sets)}>Skip</button>
    </>
  )
}
