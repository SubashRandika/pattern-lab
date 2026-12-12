import type { Item } from './goods'

/** Everything the page says about a basket. */
export function summaryOf(items: Item[]) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const shipping = total === 0 || total >= 50 ? 0 : 5
  return { count: items.length, total, shipping, toPay: total + shipping }
}
