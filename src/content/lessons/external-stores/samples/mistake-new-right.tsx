import { auction } from './auction'
import { useStore } from './use-store'

export function WithBids() {
  const lots = useStore(auction, (state) => state.lots)
  const withBids = Object.values(lots).filter((lot) => lot.bids > 0)
  return <p>{withBids.length} lots have a bid</p>
}
