import { priceOf, type Bottle } from '@hillside/wine'

export function CartLine({ bottle, count }: { bottle: Bottle; count: number }) {
  const euros = priceOf(bottle, count).toFixed(2)
  return <p>{count} × {bottle.name}: €{euros}</p>
}
