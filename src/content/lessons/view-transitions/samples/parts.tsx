import { type MuseumObject, objects } from './museum-data'

/** A coloured block stands in for the photo of an object. */
export function Picture({ object, large = false }: { object: MuseumObject; large?: boolean }) {
  const size = large ? 240 : 96
  return <div className="picture" aria-hidden="true" style={{ background: object.colour, width: size, height: size }} />
}

export function Grid({ onOpen }: { onOpen: (id: number) => void }) {
  return (
    <ul aria-label="Collection">
      {objects.map((o) => (
        <li key={o.id}>
          <button onClick={() => onOpen(o.id)}><Picture object={o} /> {o.title}</button>
        </li>
      ))}
    </ul>
  )
}

export function ObjectPage({ object, onBack }: { object: MuseumObject; onBack: () => void }) {
  return (
    <article>
      <button onClick={onBack}>Back to the collection</button>
      <h2>{object.title}</h2>
      <Picture object={object} large />
      <p>{object.made}</p>
    </article>
  )
}
