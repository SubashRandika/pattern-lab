import type { Scale } from './scale'

// This file plays the device. A real driver would talk to the USB port.
export function connectScale(port: string) {
  console.log(`Connected to ${port}`)
  let grams = 0
  const shows = new Set<(grams: number) => void>()
  return {
    listen(show) {
      shows.add(show)
      show(grams)
      return () => {
        shows.delete(show)
      }
    },
    /** Somebody puts cheese on it. */
    put(next: number) {
      grams = next
      shows.forEach((show) => show(grams))
    },
  } satisfies Scale & { put: (grams: number) => void }
}
