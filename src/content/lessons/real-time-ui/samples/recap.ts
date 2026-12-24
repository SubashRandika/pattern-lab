import { useEffect, useState } from 'react'
import type { Kitchen, Order } from './kitchen'
import { mergeOrders } from './merge-orders'

export function useOrders(kitchen: Kitchen) {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    // Only a newer version of an order counts.
    const take = (news: Order[]) =>
      setOrders((known) => mergeOrders(known, news))

    return kitchen.listen({
      // The first time, and after every break.
      onOpen: () => kitchen.loadOrders().then(take, () => {}),
      onMessage: (order) => take([order]),
    })
  }, [kitchen])

  return orders
}
