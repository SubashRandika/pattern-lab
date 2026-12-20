import { startTransition, useState, ViewTransition } from 'react'
import type { MuseumObject } from './museum-data'

export function Notes({ object }: { object: MuseumObject }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => startTransition(() => setOpen(!open))}>{open ? 'Hide the notes' : 'Read the notes'}</button>
      {open && (
        <section>
          <ViewTransition enter="slide-down">
            <p>{object.title}, made in {object.made}.</p>
          </ViewTransition>
        </section>
      )}
    </>
  )
}
