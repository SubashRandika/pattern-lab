import type { Scale } from './scale'

/** A scale without a device. A page or a test says what is on it. */
export function createPracticeScale(grams = 0) {
  const shows = new Set<(grams: number) => void>()
  return {
    listen(show) {
      shows.add(show)
      show(grams)
      return () => {
        shows.delete(show)
      }
    },
    put(next: number) {
      grams = next
      shows.forEach((show) => show(grams))
    },
  } satisfies Scale & { put: (grams: number) => void }
}

export const practiceScale = createPracticeScale()
