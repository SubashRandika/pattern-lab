export type Bottle = { name: string; euros: number }

/** From six bottles on, everything costs 10 % less. */
const discount = (count: number) => (count >= 6 ? 0.9 : 1)

export function priceOf(bottle: Bottle, count: number) {
  return bottle.euros * count * discount(count)
}
