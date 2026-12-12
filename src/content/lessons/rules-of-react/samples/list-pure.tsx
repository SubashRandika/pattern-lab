import type { Order } from './orders'

export function OrderList({ orders }: { orders: Order[] }) {
  const newestFirst = [...orders].sort((a, b) => b.placed - a.placed)

  return (
    <ul>
      {newestFirst.map((order, index) => (
        <li key={order.id}>{index + 1}. {order.customer}</li>
      ))}
    </ul>
  )
}
