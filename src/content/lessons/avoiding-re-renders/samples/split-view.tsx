import { useState, type ReactNode } from 'react'
import { Divider } from './divider'
import { orders } from './orders'
import { OrderList } from './rows'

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
