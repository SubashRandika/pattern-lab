// bin-card-container.tsx, one of 30
import { BinCard } from './bin-card'
import type { Bin } from './bins'

type Props = { kind: string; full: number }

export function BinCardContainer({ kind, full }: Props) {
  return <BinCard kind={kind} full={full} />
}

// bin-list.tsx
export function BinList({ bins }: { bins: Bin[] }) {
  return (
    <ul>
      {bins.map((bin) => <BinCardContainer key={bin.kind} {...bin} />)}
    </ul>
  )
}
