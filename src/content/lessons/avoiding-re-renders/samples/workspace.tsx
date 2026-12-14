import { useState, type ReactNode } from 'react'
import { Divider } from './divider'
import { orders, type Order } from './orders'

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

function Summary({ orders }: { orders: Order[] }) {
  const total = orders.reduce((sum, order) => sum + order.total, 0)
  return <p>{orders.length} orders, €{total}</p>
}

function OrderRow({ order }: { order: Order }) {
  const [open, setOpen] = useState(false)
  return (
    <li>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        {order.id} {order.customer}
      </button>
      {open && <p>{order.items.join(', ')}</p>}
    </li>
  )
}

function OrderList({ orders }: { orders: Order[] }) {
  return <ul>{orders.map((order) => <OrderRow key={order.id} order={order} />)}</ul>
}

export function Workspace({ orders }: { orders: Order[] }) {
  return (
    <SplitView side={<Summary orders={orders} />}>
      <OrderList orders={orders} />
    </SplitView>
  )
}

export function App() {
  return <Workspace orders={orders} />
}
