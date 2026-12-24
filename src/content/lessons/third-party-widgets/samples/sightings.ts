import type { Mark } from './tile-map'

export type Sighting = Mark & { note: string }

const all: Sighting[] = [
  { id: 'heron', label: 'Heron', x: 40, y: 45, note: 'By the pond, 7:40' },
  { id: 'owl', label: 'Owl', x: 60, y: 35, note: 'In the old barn, 6:15' },
  { id: 'wren', label: 'Wren', x: 52, y: 60, note: 'In the hedge, 8:05' },
  { id: 'swift', label: 'Swift', x: 45, y: 30, note: 'Over the road, 8:30' },
  { id: 'jay', label: 'Jay', x: 35, y: 62, note: 'In the oak, 8:50' },
]

export const firstSightings = all.slice(0, 3)

/** Another member of the club reports a bird. */
export const addSighting = (seen: Sighting[]) => all.slice(0, seen.length + 1)
