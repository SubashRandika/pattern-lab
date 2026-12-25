import { useSyncExternalStore } from 'react'
import { getBins, watchBins, type Bin } from './bins'

// Gets the data. Any component can call it.
function useBins() {
  return useSyncExternalStore(watchBins, getBins, getBins)
}

// Shows it. It takes props, and knows no source.
function BinCard({ kind, full }: Bin) {
  return <li>{kind}: {full}%</li>
}

// Brings them together. No container is needed.
export function BinList() {
  const bins = useBins()
  return (
    <ul>
      {bins.map((bin) => <BinCard key={bin.kind} {...bin} />)}
    </ul>
  )
}
