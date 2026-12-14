import { useState } from 'react'
import type { Order } from './orders'

export function OrderRow({ order }: { order: Order }) {
  const [hovered, setHovered] = useState(false)
  return (
    <li
      style={{ background: hovered ? 'lightyellow' : undefined }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {order.id} {order.customer}
    </li>
  )
}
