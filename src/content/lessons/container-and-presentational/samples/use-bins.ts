import { useSyncExternalStore } from 'react'
import { getBins, watchBins } from './bins'

/** All bins, now and after each report. */
export function useBins() {
  return useSyncExternalStore(watchBins, getBins, getBins)
}
