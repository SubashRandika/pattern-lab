import { useEffect, useState } from 'react'
import { loadPeople, type Person } from './api'

export function People() {
  const [people, setPeople] = useState<Person[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    loadPeople().then(setPeople, () => setFailed(true))
  }, [])

  if (failed) return <p role="alert">Could not load this list.</p>
  if (!people) return <p>Loading…</p>
  if (people.length === 0) return <p>Nothing here yet.</p>
  return <ul>{people.map((person) => <li key={person.id}>{person.name}</li>)}</ul>
}
