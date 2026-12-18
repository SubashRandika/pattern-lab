export type Photo = { id: number; title: string }

const places = ['Beach', 'Bench', 'Boat', 'Bridge', 'Castle', 'Cliff', 'Forest', 'Harbour', 'Lake', 'Lighthouse', 'Market', 'Meadow', 'Mountain', 'River', 'Station', 'Street']

export const library: Photo[] = places.flatMap((place, i) => [
  { id: i * 2, title: `${place} at dawn` },
  { id: i * 2 + 1, title: `${place} at dusk` },
])

export const matches = (photo: Photo, filter: string) => photo.title.toLowerCase().includes(filter.toLowerCase())

/** Stands for the work of drawing a real photo: decoding, scaling and laying it out. Here, 8 ms each. */
export function drawSlowly(ms = 8) {
  const end = performance.now() + ms
  while (performance.now() < end) {
    // The browser can do nothing else meanwhile.
  }
}
