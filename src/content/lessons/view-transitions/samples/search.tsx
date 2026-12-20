import { useDeferredValue, useState, ViewTransition } from 'react'
import { objects } from './museum-data'
import { Picture } from './parts'

export function Search() {
  const [text, setText] = useState('')
  const query = useDeferredValue(text) // the grid follows in a render that can animate
  const found = objects.filter((o) => o.title.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <>
      <input aria-label="Search the collection" value={text} onChange={(e) => setText(e.target.value)} />
      <ul aria-label="Results">
        {found.map((o) => (
          <ViewTransition key={o.id}>
            <li><Picture object={o} /> {o.title}</li>
          </ViewTransition>
        ))}
      </ul>
    </>
  )
}
