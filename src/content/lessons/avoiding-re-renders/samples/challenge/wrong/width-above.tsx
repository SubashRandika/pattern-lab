import { useState, type ReactNode } from 'react'
import { Divider, OrderRow, Summary, type Order } from './parts'

export type { Order }

type SplitViewProps = { width: number; onResize: (width: number) => void; side: ReactNode; children: ReactNode }

function SplitView({ width, onResize, side, children }: SplitViewProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside>{side}</aside>
      <Divider width={width} onResize={onResize} />
      <main>{children}</main>
    </div>
  )
}

export function Workspace({ orders }: { orders: Order[] }) {
  const [width, setWidth] = useState(280)
  return (
    <SplitView width={width} onResize={setWidth} side={<Summary orders={orders} />}>
      <ul>{orders.map((order) => <OrderRow key={order.id} order={order} />)}</ul>
    </SplitView>
  )
}
