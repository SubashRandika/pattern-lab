import { useState, type ReactNode } from 'react'
import { Divider, OrderRow, Summary, type Order } from './parts'

export type { Order }

function SplitView({ side, list }: { side: ReactNode; list: () => ReactNode }) {
  const [width, setWidth] = useState(280)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside>{side}</aside>
      <Divider width={width} onResize={setWidth} />
      <main>{list()}</main>
    </div>
  )
}

function OrderList({ orders }: { orders: Order[] }) {
  return <ul>{orders.map((order) => <OrderRow key={order.id} order={order} />)}</ul>
}

export function Workspace({ orders }: { orders: Order[] }) {
  return <SplitView side={<Summary orders={orders} />} list={() => <OrderList orders={orders} />} />
}
