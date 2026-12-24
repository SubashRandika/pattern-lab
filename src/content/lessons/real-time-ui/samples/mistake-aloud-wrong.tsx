import type { Order } from './kitchen'

export function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul aria-live="assertive">
      {orders.map(({ id, dish, table }) => (
        <li key={id}>{dish}, table {table}</li>
      ))}
    </ul>
  )
}
