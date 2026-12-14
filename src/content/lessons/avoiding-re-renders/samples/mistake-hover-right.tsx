import type { Order } from './orders'

// In the stylesheet: .order-row:hover { background: lightyellow }

export function OrderRow({ order }: { order: Order }) {
  return <li className="order-row">{order.id} {order.customer}</li>
}
