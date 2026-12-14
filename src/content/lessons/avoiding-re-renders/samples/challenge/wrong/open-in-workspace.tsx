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

export function Workspace({ orders }: { orders: Order[] }) {
  const [openIds, setOpenIds] = useState<Set<number>>(new Set())
  function toggle(id: number) {
    const next = new Set(openIds)
    if (!next.delete(id)) next.add(id)
    setOpenIds(next)
  }
  return (
    <SplitView side={<Summary orders={orders} />}>
      <ul>
        {orders.map((order) => <ToggledRow key={order.id} order={order} open={openIds.has(order.id)} onToggle={() => toggle(order.id)} />)}
      </ul>
    </SplitView>
  )
}
