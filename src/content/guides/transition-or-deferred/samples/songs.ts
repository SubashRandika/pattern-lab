export type Song = { id: number; title: string; artist: string }

export const songs: Song[] = [
  'Lullaby', 'Lights', 'Lemon Tree', 'Little Wing', 'Lost Stars', 'Longview', 'Moonlight', 'Mountain Song',
  'Night Drive', 'Ocean Eyes', 'Paper Planes', 'River', 'Sunrise', 'Tides', 'Wildfire', 'Yellow',
].map((title, id) => ({ id, title, artist: id % 2 ? 'The Harbour Band' : 'Mira Vale' }))

export const matching = (filter: string) => songs.filter((s) => s.title.toLowerCase().includes(filter.toLowerCase()))

/** Stands for the work of drawing a real row, with its cover and waveform. Here, 8 ms each. */
export function drawSlowly(ms = 8) {
  const end = performance.now() + ms
  while (performance.now() < end) {
    // busy
  }
}
