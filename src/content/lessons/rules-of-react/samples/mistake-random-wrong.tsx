import type { Order } from './orders'

export function Hints({ orders }: { orders: Order[] }) {
  return (
    <ul>
      {orders.map((order) => (
        <li key={Math.random()}><input aria-label={`Hint for ${order.customer}`} /></li>
      ))}
    </ul>
  )
}
