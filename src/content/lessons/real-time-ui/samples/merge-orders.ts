import type { Order } from './kitchen'

/** Puts news into what is known. Only a newer version counts. */
export function mergeOrders(known: Order[], news: Order[]) {
  const byId = new Map(known.map((order) => [order.id, order]))
  let changed = false

  for (const order of news) {
    const old = byId.get(order.id)
    if (old && old.version >= order.version) continue
    byId.set(order.id, order)
    changed = true
  }

  if (!changed) return known
  return [...byId.values()].sort((a, b) => a.id - b.id)
}
