import { ViewTransition } from 'react'
import { objects } from './museum-data'
import { Picture } from './parts'

export function Grid({ onOpen }: { onOpen: (id: number) => void }) {
  return (
    <ul aria-label="Collection">
      {objects.map((o) => (
        <li key={o.id}>
          <button onClick={() => onOpen(o.id)}>
            <ViewTransition name={`picture-${o.id}`}><Picture object={o} /></ViewTransition> {o.title}
          </button>
        </li>
      ))}
    </ul>
  )
}
