import { auction, placeBid } from './auction'
import { useStore } from './use-store'

export function LotRow({ id }: { id: number }) {
  const lot = useStore(auction, (state) => state.lots[id]!)
  return (
    <li>
      {lot.title}: {lot.price} euros{' '}
      <button type="button" onClick={() => placeBid(id, lot.price + 10)}>Bid {lot.price + 10} for {lot.title}</button>
    </li>
  )
}
