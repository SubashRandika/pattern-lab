import { useState, type ReactNode } from 'react'
import { Divider, OrderRow, Summary, type Order } from './parts'

export type { Order }

function SplitView({ orders, children }: { orders: Order[]; children: ReactNode }) {
  const [width, setWidth] = useState(280)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside><Summary orders={orders} /></aside>
      <Divider width={width} onResize={setWidth} />
      <main>{children}</main>
    </div>
  )
}

export function Workspace({ orders }: { orders: Order[] }) {
  return (
    <SplitView orders={orders}>
      <ul>{orders.map((order) => <OrderRow key={order.id} order={order} />)}</ul>
    </SplitView>
  )
}
