import { useState, type ComponentType } from 'react'

export type Readings = Record<string, number>
type Entry = { id: string; Tile: ComponentType<{ readings: Readings }> }

/** Each maker adds a tile here, from a file of its own. */
export const tiles: Entry[] = []

export function Panel({ readings }: { readings: Readings }) {
  const [open, setOpen] = useState(false)
  return (
    <section>
      <button onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Open'} the roof
      </button>
      {tiles.map(({ id, Tile }) => <Tile key={id} readings={readings} />)}
    </section>
  )
}
