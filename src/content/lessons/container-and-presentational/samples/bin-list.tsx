import { BinCard } from './bin-card'
import { useBins } from './use-bins'

export function BinList() {
  const bins = useBins()
  return (
    <ul>
      {bins.map((bin) => <BinCard key={bin.kind} {...bin} />)}
    </ul>
  )
}
