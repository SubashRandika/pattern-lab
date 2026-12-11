import { useState } from 'react'
import { loadPeople } from './api'
import { DataList } from './data-list'

export function Page() {
  const [dark, setDark] = useState(false)
  return (
    <div className={dark ? 'dark' : 'light'}>
      <button onClick={() => setDark(!dark)}>Theme</button>
      <DataList load={() => loadPeople()}>{(people) => <p>{people.length} people</p>}</DataList>
    </div>
  )
}
