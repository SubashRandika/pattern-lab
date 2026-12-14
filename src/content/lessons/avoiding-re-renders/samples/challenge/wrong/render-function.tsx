import { useState, type ReactNode } from 'react'

export type Order = { id: number; customer: string; total: number; items: string[] }

export function Divider({ width, onResize }: { width: number; onResize: (width: number) => void }) {
  const resize = (next: number) => onResize(Math.min(480, Math.max(200, Math.round(next))))
  return (
    <div
      role="separator" aria-orientation="vertical" aria-label="Width of the summary"
      aria-valuenow={width} aria-valuemin={200} aria-valuemax={480} tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') resize(width - 16)
        if (event.key === 'ArrowRight') resize(width + 16)
      }}
    />
  )
}

export function Summary({ orders }: { orders: Order[] }) {
  const total = orders.reduce((sum, order) => sum + order.total, 0)
  return <p>{orders.length} orders, €{total}</p>
}

/** A row that keeps its own state. */
export function OrderRow({ order }: { order: Order }) {
  const [open, setOpen] = useState(false)
  return <ToggledRow order={order} open={open} onToggle={() => setOpen(!open)} />
}

/** A row that is told whether it is open. */
export function ToggledRow({ order, open, onToggle }: { order: Order; open: boolean; onToggle: () => void }) {
  return (
    <li>
      <button aria-expanded={open} onClick={onToggle}>{order.id} {order.customer}</button>
      {open && <p>{order.items.join(', ')}</p>}
    </li>
  )
}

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
