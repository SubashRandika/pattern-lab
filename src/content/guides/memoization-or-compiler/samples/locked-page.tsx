import { useCallback, useState } from 'react'
import { orders } from './orders'
import { OrderRow } from './orders-page'

export function OrdersPage({ locked }: { locked: boolean }) {
  const [note, setNote] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const select = useCallback((id: number) => {
    if (!locked) setSelectedId((current) => (current === id ? null : id))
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
