import type { Order } from './orders'

export function PerCustomer({ orders }: { orders: Order[] }) {
  const counts: Record<string, number> = {}
  for (const order of orders) counts[order.customer] = (counts[order.customer] ?? 0) + 1

  return <ul>{Object.entries(counts).map(([name, count]) => <li key={name}>{name}: {count}</li>)}</ul>
}
