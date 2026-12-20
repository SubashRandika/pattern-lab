import { addTransitionType, startTransition, useState, ViewTransition } from 'react'
import { neighbour, objects } from './museum-data'

export function Viewer() {
  const [id, setId] = useState(1)
  const object = objects.find((o) => o.id === id)!

  function move(step: 1 | -1) {
    startTransition(() => { // only updates in a transition animate
      addTransitionType(step === 1 ? 'next' : 'previous')
      setId(neighbour(id, step))
    })
  }

  return (
    <>
      <button onClick={() => move(-1)}>Previous</button>
      <button onClick={() => move(1)}>Next</button>
      <ViewTransition key={id} enter={{ next: 'from-right', previous: 'from-left', default: 'none' }}>
        <h2>{object.title}</h2>
      </ViewTransition>
    </>
  )
}
