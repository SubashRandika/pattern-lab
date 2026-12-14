import type { Order } from './orders'

/** Adds up every order, each time it runs. */
export function Summary({ orders }: { orders: Order[] }) {
  const total = orders.reduce((sum, order) => sum + order.total, 0)
  return <p>{orders.length} orders, €{total}</p>
}
