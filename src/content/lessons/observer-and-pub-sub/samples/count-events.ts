import { trainPassed } from './track-events'

/** Counts for the statistics. No component knows about it. */
export function startCounting(send: (name: string) => void) {
  return trainPassed.listen(() => send('train-passed'))
}
