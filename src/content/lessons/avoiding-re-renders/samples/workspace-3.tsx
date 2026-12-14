import { useState } from 'react'
import { Divider } from './divider'
import { orders, type Order } from './orders'
import { Summary } from './summary'

function useWorkspace() {
  const [width, setWidth] = useState(280)
  const [openId, setOpenId] = useState<number | null>(null)
  const toggle = (id: number) => setOpenId(id === openId ? null : id)
  return { width, setWidth, openId, toggle }
}

function OrderRow({ order, open, onToggle }: { order: Order; open: boolean; onToggle: () => void }) {
  return (
    <li>
      <button aria-expanded={open} onClick={onToggle}>{order.id} {order.customer}</button>
      {open && <p>{order.items.join(', ')}</p>}
    </li>
  )
}

export function Workspace() {
  const { width, setWidth, openId, toggle } = useWorkspace()
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside><Summary orders={orders} /></aside>
      <Divider width={width} onResize={setWidth} />
      <ul>
        {orders.map((order) => (
          <OrderRow key={order.id} order={order} open={order.id === openId} onToggle={() => toggle(order.id)} />
        ))}
      </ul>
    </div>
  )
}
