import { useState } from 'react'
import type { Order } from './orders'

type Props = { orders: Order[]; onPack: (id: string) => void }

export function OrderList({ orders, onPack }: Props) {
  const [packed, setPacked] = useState<string[]>([])
  if (orders.length === 0) return <p>No orders yet</p>

  function pack(id: string) {
    setPacked([...packed, id])
    onPack(id)
  }

  const newestFirst = [...orders].sort((a, b) => b.placed - a.placed)
  return (
    <ul>
      {newestFirst.map((order, index) => (
        <li key={order.id}>
          {index + 1}. {order.customer} {packed.includes(order.id) ? 'Packed' : <button onClick={() => pack(order.id)}>Pack</button>}
        </li>
      ))}
    </ul>
  )
}
