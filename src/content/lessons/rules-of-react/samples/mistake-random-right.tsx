import type { Order } from './orders'

export function Hints({ orders }: { orders: Order[] }) {
  return (
    <ul>
      {orders.map((order) => (
        <li key={order.id}><input aria-label={`Hint for ${order.customer}`} /></li>
      ))}
    </ul>
  )
}
