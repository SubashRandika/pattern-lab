// bin-list.tsx
import { BinCard } from './bin-card'
import type { Bin } from './bins'

export function BinList({ bins }: { bins: Bin[] }) {
  return (
    <ul>
      {bins.map((bin) => <BinCard key={bin.kind} {...bin} />)}
    </ul>
  )
}
