import { useState } from 'react'
import type { Order } from './orders'

let lineNumber = 0

export function OrderList({ orders }: { orders: Order[] }) {
  orders.sort((a, b) => b.placed - a.placed)
  if (orders.length === 0) return <p>No orders yet</p>
  const [packed, setPacked] = useState<string[]>([])

  return (
    <ul>
      {orders.map((order) => {
        lineNumber = lineNumber + 1
        return (
          <li key={order.id}>
            {lineNumber}. {order.customer} {packed.includes(order.id) ? 'Packed' : <button onClick={() => setPacked([...packed, order.id])}>Pack</button>}
          </li>
        )
      })}
    </ul>
  )
}
