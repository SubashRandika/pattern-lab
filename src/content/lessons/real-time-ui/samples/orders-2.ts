import { useEffect, useState } from 'react'
import type { Kitchen, Order } from './kitchen'

export function useOrders(kitchen: Kitchen) {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    kitchen.loadOrders().then((copy) => setOrders(copy))
    return kitchen.listen({
      onMessage: (order) =>
        setOrders((known) => [
          ...known.filter(({ id }) => id !== order.id),
          order,
        ]),
    })
  }, [kitchen])

  return orders
}
