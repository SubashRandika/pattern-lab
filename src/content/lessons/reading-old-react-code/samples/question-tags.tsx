import { AuctionPrice } from './auction-price'
import { PriceTag } from './price-tag'

export function StampRow() {
  return (
    <p>
      Now <PriceTag amount={12} />, at the auction <AuctionPrice amount={30} />
    </p>
  )
}
