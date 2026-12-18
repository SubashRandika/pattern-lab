import { useEffect, useState } from 'react'

export type Exercise = { name: string; sets: number }
export type Plan = { name: string; exercises: Exercise[] }
type SessionProps = { plan: Plan; onFinish: (sets: number) => void }

export function Session({ plan, onFinish }: SessionProps) {
  const [index, setIndex] = useState(0)
  const [done, setDone] = useState(0)
  const [sets, setSets] = useState(0)
  const [over, setOver] = useState(false)
  const [rest, setRest] = useState(60)
  const exercise = plan.exercises[index]

  // Keeps the screen of the phone on while the workout runs.
  useEffect(() => {
    if (over) return
    const lock = navigator.wakeLock.request('screen').catch(() => null)
    return () => {
      lock.then((sentinel) => sentinel?.release())
    }
  }, [over])

  // Counts each set.
  useEffect(() => {
    if (done > 0) setSets((n) => n + 1)
  }, [done])

  // Moves on when all sets are done.
  useEffect(() => {
    if (exercise && done === exercise.sets) {
      setIndex(index + 1)
      setDone(0)
    }
  }, [exercise, done, index])

  // Notices the end.
  useEffect(() => {
    if (index === plan.exercises.length) setOver(true)
  }, [index, plan.exercises.length])

  // Tells the page.
  useEffect(() => {
    if (over) onFinish(sets)
  }, [over, sets, onFinish])

  // Starts again with another plan.
  useEffect(() => {
    setIndex(0)
    setDone(0)
    setSets(0)
    setOver(false)
  }, [plan])

  if (over || !exercise) return <p>Well done! Sets done: {sets}.</p>
  return (
    <section>
      <h2>{exercise.name}</h2>
      <p>Set {done + 1} of {exercise.sets}, then rest {rest} s</p>
      <button onClick={() => setDone(done + 1)}>Done</button>
      <button onClick={() => setDone(exercise.sets)}>Skip</button>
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
