import { priceOf } from './price-of'

export function Price({ grams }: { grams: number }) {
  return <p>€{priceOf(grams, 24).toFixed(2)}</p>
}
