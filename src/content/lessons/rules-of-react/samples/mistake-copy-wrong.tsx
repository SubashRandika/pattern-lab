import type { Order } from './orders'

export function PerCustomer({ orders }: { orders: Order[] }) {
  const counts = orders.reduce<Record<string, number>>(
    (before, order) => ({ ...before, [order.customer]: (before[order.customer] ?? 0) + 1 }),
    {},
  )
  return <ul>{Object.entries(counts).map(([name, count]) => <li key={name}>{name}: {count}</li>)}</ul>
}
