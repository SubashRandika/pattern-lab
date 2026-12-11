import { useEffect, useState, type ReactNode } from 'react'
import { loadPeople, type Person } from './api'

export function LoadPeople({ render }: { render: (people: Person[]) => ReactNode }) {
  const [people, setPeople] = useState<Person[] | null>(null)

  useEffect(() => {
    loadPeople().then(setPeople)
  }, [])

  return people ? render(people) : <p>Loading…</p>
}

export function PeoplePage() {
  return <LoadPeople render={(people) => <p>{people.map((person) => person.name).join(', ')}</p>} />
}
