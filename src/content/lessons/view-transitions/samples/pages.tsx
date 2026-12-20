import { ViewTransition } from 'react'
import { type MuseumObject, objects } from './museum-data'
import { Picture } from './parts'

// The same name in the grid and on the page: the browser moves the picture from one to the other.
const pictureName = (id: number) => `picture-${id}`

export function Grid({ onOpen }: { onOpen: (id: number) => void }) {
  return (
    <ul aria-label="Collection" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, listStyle: 'none', padding: 0 }}>
      {objects.map((o) => (
        <li key={o.id}>
          <button onClick={() => onOpen(o.id)}>
            <ViewTransition name={pictureName(o.id)}><Picture object={o} /></ViewTransition> {o.title}
          </button>
        </li>
      ))}
    </ul>
  )
}

type PageProps = { object: MuseumObject; onBack: () => void; onMove?: (step: 1 | -1) => void }

export function ObjectPage({ object, onBack, onMove }: PageProps) {
  return (
    <article>
      <button onClick={onBack}>Back to the collection</button>
      {onMove && <button onClick={() => onMove(-1)}>Previous</button>}
      {onMove && <button onClick={() => onMove(1)}>Next</button>}
      <h2>{object.title}</h2>
      <ViewTransition name={pictureName(object.id)}><Picture object={object} large /></ViewTransition>
      <p>{object.made}</p>
    </article>
  )
}
