import { startTransition, useState, ViewTransition } from 'react'
import { objects } from './museum-data'

export function Filters() {
  const [kind, setKind] = useState('All')
  const shown = objects.filter((o) => kind === 'All' || o.kind === kind)

  return (
    <>
      <button onClick={() => setKind('Clocks')}>Clocks</button>
      <button onClick={() => startTransition(() => setKind('All'))}>All</button>
      <ul>
        {shown.map((o) => (
          <ViewTransition key={o.id}><li>{o.title}</li></ViewTransition>
        ))}
      </ul>
    </>
  )
}
