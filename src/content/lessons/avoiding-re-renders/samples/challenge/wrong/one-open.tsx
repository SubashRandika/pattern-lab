import { useState, type ReactNode } from 'react'
import { Divider, Summary, ToggledRow, type Order } from './parts'

export type { Order }

function SplitView({ side, children }: { side: ReactNode; children: ReactNode }) {
  const [width, setWidth] = useState(280)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside>{side}</aside>
      <Divider width={width} onResize={setWidth} />
      <main>{children}</main>
    </div>
  )
}

function OrderList({ orders }: { orders: Order[] }) {
  const [openId, setOpenId] = useState<number | null>(null)
  return (
    <ul>
      {orders.map((order) => (
        <ToggledRow key={order.id} order={order} open={order.id === openId} onToggle={() => setOpenId(order.id === openId ? null : order.id)} />
      ))}
    </ul>
  )
}

export function Workspace({ orders }: { orders: Order[] }) {
  return (
    <SplitView side={<Summary orders={orders} />}>
      <OrderList orders={orders} />
    </SplitView>
  )
}
