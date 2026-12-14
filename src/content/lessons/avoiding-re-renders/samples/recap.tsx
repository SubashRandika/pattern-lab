import { useState, type ReactNode } from 'react'
import { Divider } from './divider'
import { orders } from './orders'
import { OrderList } from './rows'
import { Summary } from './summary'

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

export function Workspace() {
  return (
    <SplitView side={<Summary orders={orders} />}>
      <OrderList orders={orders} />
    </SplitView>
  )
}
