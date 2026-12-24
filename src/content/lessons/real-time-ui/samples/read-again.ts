import { useEffect, useState } from 'react'
import type { Kitchen, Order } from './kitchen'

export function useOrders(kitchen: Kitchen) {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    let newest = 0

    async function readAgain() {
      const mine = ++newest
      const copy = await kitchen.loadOrders().catch(() => null)
      if (copy && mine === newest) setOrders(copy)
    }

    const stop = kitchen.listen({ onOpen: readAgain, onMessage: readAgain })
    return () => {
      newest++
      stop()
    }
  }, [kitchen])

  return orders
}
