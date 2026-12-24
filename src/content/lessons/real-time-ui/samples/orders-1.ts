import { useEffect, useState } from 'react'
import type { Kitchen, Order } from './kitchen'

export function useOrders(kitchen: Kitchen) {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    let stop = () => {}
    kitchen.loadOrders().then((copy) => {
      setOrders(copy)
      stop = kitchen.listen({
        onMessage: (order) => setOrders((known) => [...known, order]),
      })
    })
    return () => stop()
  }, [kitchen])

  return orders
}
