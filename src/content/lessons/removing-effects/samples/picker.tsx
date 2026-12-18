import { useEffect, useState } from 'react'

type Api = { exercises: (group: string) => Promise<string[]>; tip: (exercise: string) => Promise<string> }
type Loaded<T> = { for: string; value: T }

export function Picker({ api }: { api: Api }) {
  const [group, setGroup] = useState('Legs')
  const [exercise, setExercise] = useState('')
  const [list, setList] = useState<Loaded<string[]>>()
  const [tip, setTip] = useState<Loaded<string>>()

  useEffect(() => {
    let current = true
    api.exercises(group).then((names) => { if (current) setList({ for: group, value: names }) })
    return () => { current = false }
  }, [api, group])

  useEffect(() => {
    if (!exercise) return
    let current = true
    api.tip(exercise).then((text) => { if (current) setTip({ for: exercise, value: text }) })
    return () => { current = false }
  }, [api, exercise])

  function chooseGroup(next: string) {
    setGroup(next)
    setExercise('')
  }

  const names = list?.for === group ? list.value : []
  return (
    <>
      <select aria-label="Muscles" value={group} onChange={(event) => chooseGroup(event.target.value)}>
        <option>Legs</option>
        <option>Back</option>
      </select>
      <select aria-label="Exercise" value={exercise} onChange={(event) => setExercise(event.target.value)}>
        <option value="">Choose one</option>
        {names.map((name) => <option key={name}>{name}</option>)}
      </select>
      {tip?.for === exercise && <p>{tip.value}</p>}
    </>
  )
}
