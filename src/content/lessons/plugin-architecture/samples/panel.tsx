import { useState } from 'react'
import { Place } from './place'
import type { Readings } from './plugin'

export function Panel({ readings }: { readings: Readings }) {
  const [open, setOpen] = useState(false)
  return (
    <section>
      <button onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Open'} the roof
      </button>
      <Place name="tile" give={{ readings }} />
      <Place
        name="alarm"
        give={{ readings, openRoof: () => setOpen(true) }}
      />
    </section>
  )
}
