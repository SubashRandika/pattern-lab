import { memo, useCallback, useState } from 'react'
import { orders, type Order } from './orders'

type RowProps = {
  order: Order
  selected: boolean
  onSelect: (id: number) => void
}

const OrderRow = memo(function OrderRow(props: RowProps) {
  const { order, selected, onSelect } = props
  const day = order.pickup.toLocaleDateString('en-GB', { dateStyle: 'full' })
  return (
    <li>
      <button aria-pressed={selected} onClick={() => onSelect(order.id)}>
        {order.customer}: {order.bouquet}, {day}
      </button>
    </li>
  )
})

export function OrdersPage() {
  const [note, setNote] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const select = useCallback((id: number) => {
    setSelectedId((current) => (current === id ? null : id))
  }, [])
  return (
    <>
      <label>
        Note for the driver
        <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <ul>
        {orders.map((order) => (
          <OrderRow
            key={order.id} order={order}
            selected={order.id === selectedId} onSelect={select}
          />
        ))}
      </ul>
    </>
  )
}
