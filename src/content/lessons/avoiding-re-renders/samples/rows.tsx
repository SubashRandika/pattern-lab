import { useState } from 'react'
import type { Order } from './orders'

export function OrderRow({ order }: { order: Order }) {
  const [open, setOpen] = useState(false)
  return (
    <li>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        {order.id} {order.customer}
      </button>
      {open && <p>{order.items.join(', ')}</p>}
    </li>
  )
}

export function OrderList({ orders }: { orders: Order[] }) {
  return <ul>{orders.map((order) => <OrderRow key={order.id} order={order} />)}</ul>
}
