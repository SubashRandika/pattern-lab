import { useEffect, useState } from 'react'
import { loadOrders, type Order } from './api'

export function Orders() {
  const [orders, setOrders] = useState<Order[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    loadOrders().then(setOrders, () => setFailed(true))
  }, [])

  if (failed) return <p role="alert">Could not load this list.</p>
  if (!orders) return <p>Loading…</p>
  if (orders.length === 0) return <p>Nothing here yet.</p>
  return <p>Total: {orders.reduce((sum, order) => sum + order.total, 0)}</p>
}
