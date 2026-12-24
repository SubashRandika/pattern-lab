import { useEffect, useState } from 'react'
import type { Kitchen, Order } from './kitchen'
import { mergeOrders } from './merge-orders'

export function useMessages(kitchen: Kitchen) {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => kitchen.listen({
    onMessage: (order) =>
      setOrders((known) => mergeOrders(known, [order])),
  }), [kitchen])

  return orders
}
