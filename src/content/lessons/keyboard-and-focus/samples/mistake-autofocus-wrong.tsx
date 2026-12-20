import { useState } from 'react'
import { columns } from './tasks'

function Column({ name }: { name: string }) {
  return (
    <section>
      <h2>{name}</h2>
      <label>Quick add to {name} <input autoFocus /></label>
    </section>
  )
}

export function Board() {
  const [hideDone, setHideDone] = useState(false)
  return (
    <div>
      <button type="button" aria-pressed={hideDone} onClick={() => setHideDone(!hideDone)}>Hide Done</button>
      {columns.filter((column) => !hideDone || column !== 'Done').map((column) => <Column key={column} name={column} />)}
    </div>
  )
}
