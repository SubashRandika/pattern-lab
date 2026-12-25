import type { Bin } from './bins'

export function BinCard({ kind, full, pickup }: Bin) {
  return (
    <li>
      <h3>{kind}</h3>
      <p>{full < 90 ? `${full}% full` : 'Full. Please ask us.'}</p>
      {pickup && <p>Emptied on {pickup}</p>}
    </li>
  )
}
