import { useEffect, useState, type ReactNode } from 'react'
import { loadPeople, type Person } from './api'

export function LoadPeople({ children }: { children: (people: Person[]) => ReactNode }) {
  const [people, setPeople] = useState<Person[] | null>(null)

  useEffect(() => {
    loadPeople().then(setPeople)
  }, [])

  return people ? children(people) : <p>Loading…</p>
}

export function PeoplePage() {
  return (
    <LoadPeople>
      {(people) => <p>{people.map((person) => person.name).join(', ')}</p>}
    </LoadPeople>
  )
}
