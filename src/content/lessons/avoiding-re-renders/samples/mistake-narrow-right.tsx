import { useState, type ReactNode } from 'react'
import { Divider } from './divider'
import { orders, type Order } from './orders'

// In the stylesheet:
//   main { container-type: inline-size }
//   @container (width < 420px) { .customer { display: none } }

function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul>
      {orders.map((order) => <li key={order.id}>{order.id} <span className="customer">{order.customer}</span></li>)}
    </ul>
  )
}

function SplitView({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState(280)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside>Today’s orders</aside>
      <Divider width={width} onResize={setWidth} />
      <main>{children}</main>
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
