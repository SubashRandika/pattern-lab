import { useEffect, useState } from 'react'
import type { Kitchen, Order } from './kitchen'
import { mergeOrders } from './merge-orders'

export function useOrders(kitchen: Kitchen, first: Order[]) {
  const [orders, setOrders] = useState(first)
  const [live, setLive] = useState(false)

  useEffect(() => kitchen.listen({
    onOpen: () => setLive(true),
    onMessage: (order) =>
      setOrders((known) => mergeOrders(known, [order])),
    onClose: () => setLive(false),
  }), [kitchen])

  return { orders, live }
}
