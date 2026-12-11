import { useState } from 'react'
import { loadPeople, type Person } from './api'
import { DataList } from './data-list'

function Count({ people }: { people: Person[] }) {
  const [open, setOpen] = useState(false)
  return <button onClick={() => setOpen(!open)}>{open ? people.length : 'Count'}</button>
}

export function People() {
  return <DataList load={loadPeople}>{(people) => <Count people={people} />}</DataList>
}
