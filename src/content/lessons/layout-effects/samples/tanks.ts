/** `x` is in per cent from the left edge of the map, `y` in pixels. */
export type Tank = { id: number; text: string; x: number; y: number }

export const tanks: Tank[] = [
  { id: 1, text: 'Jellyfish, in the dark', x: 10, y: 20 },
  { id: 2, text: 'Rays', x: 60, y: 70 },
  { id: 3, text: 'Sharks, feeding at 14:00', x: 90, y: 120 },
]
