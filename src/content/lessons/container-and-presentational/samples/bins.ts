export type Bin = { kind: string; full: number; pickup?: string }

let bins: Bin[] = [
  { kind: 'Glass', full: 70, pickup: 'Monday' },
  { kind: 'Paper', full: 95, pickup: 'Friday' },
]
const watchers = new Set<() => void>()

export const getBins = () => bins

/** Calls `tell` after each change, until you call what it returns. */
export function watchBins(tell: () => void) {
  watchers.add(tell)
  return () => { watchers.delete(tell) }
}

/** The scale under a bin reports how full it is. */
export function report(kind: string, full: number) {
  bins = bins.map((bin) => (bin.kind === kind ? { ...bin, full } : bin))
  watchers.forEach((tell) => tell())
}
