import { auction } from './auction'
import { useStore } from './use-store'

export function WithBids() {
  const lots = useStore(auction, (state) => Object.values(state.lots).filter((lot) => lot.bids > 0))
  return <p>{lots.length} lots have a bid</p>
}
