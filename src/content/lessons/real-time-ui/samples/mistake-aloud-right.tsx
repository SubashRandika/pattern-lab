import type { Order } from './kitchen'

export function OrderList({ orders }: { orders: Order[] }) {
  return (
    <>
      <p role="status">{orders.length} orders to cook</p>
      <ul>
        {orders.map(({ id, dish, table }) => (
          <li key={id}>{dish}, table {table}</li>
        ))}
      </ul>
    </>
  )
}
