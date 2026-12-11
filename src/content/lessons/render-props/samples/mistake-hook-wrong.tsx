import { useState } from 'react'
import { loadPeople } from './api'
import { DataList } from './data-list'

export function People() {
  return (
    <DataList load={loadPeople}>
      {(people) => {
        const [open, setOpen] = useState(false) // this state belongs to DataList
        return <button onClick={() => setOpen(!open)}>{open ? people.length : 'Count'}</button>
      }}
    </DataList>
  )
}
