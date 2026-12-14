import { useState } from 'react'
import { Divider } from './divider'
import { orders, type Order } from './orders'
import { Summary } from './summary'

function OrderRow({ order }: { order: Order }) {
  return <li>{order.id} {order.customer}</li>
}

export function Workspace() {
  const [width, setWidth] = useState(280)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside><Summary orders={orders} /></aside>
      <Divider width={width} onResize={setWidth} />
      <ul>
        {orders.map((order) => <OrderRow key={order.id} order={order} />)}
      </ul>
    </div>
  )
}
