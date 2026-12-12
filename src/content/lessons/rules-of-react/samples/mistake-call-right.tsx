import { useState } from 'react'
import type { Order } from './orders'

function OrderRow({ order }: { order: Order }) {
  const [packed, setPacked] = useState(false)
  return <li><button aria-pressed={packed} onClick={() => setPacked(true)}>{order.customer}</button></li>
}

export function OrderRows({ orders }: { orders: Order[] }) {
  return <ul>{orders.map((order) => <OrderRow key={order.id} order={order} />)}</ul>
}
