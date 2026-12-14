import { cloneElement, useState, type ReactElement } from 'react'
import { Divider } from './divider'
import { orders, type Order } from './orders'

function OrderList({ orders, narrow = false }: { orders: Order[]; narrow?: boolean }) {
  return (
    <ul>
      {orders.map((order) => <li key={order.id}>{order.id} {!narrow && order.customer}</li>)}
    </ul>
  )
}

function SplitView({ children }: { children: ReactElement<{ narrow?: boolean }> }) {
  const [width, setWidth] = useState(280)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside>Today’s orders</aside>
      <Divider width={width} onResize={setWidth} />
      <main>{cloneElement(children, { narrow: width > 360 })}</main>
    </div>
  )
}

export function Workspace() {
  return (
    <SplitView>
      <OrderList orders={orders} />
    </SplitView>
  )
}
