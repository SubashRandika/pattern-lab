import { useState, type ReactNode } from 'react'
import { Divider } from './divider'
import { orders } from './orders'
import { OrderList } from './rows'

type SplitViewProps = { width: number; onResize: (width: number) => void; children: ReactNode }

function SplitView({ width, onResize, children }: SplitViewProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside>Today’s orders</aside>
      <Divider width={width} onResize={onResize} />
      <main>{children}</main>
    </div>
  )
}

export function Workspace() {
  const [width, setWidth] = useState(280)
  return (
    <SplitView width={width} onResize={setWidth}>
      <OrderList orders={orders} />
    </SplitView>
  )
}
