import { PriceTag } from './price-tag'

const euros = (cents: number) => `€${(cents / 100).toFixed(2)}`

export default function BedPrice() {
  return <PriceTag cents={2850} format={euros} />
}
