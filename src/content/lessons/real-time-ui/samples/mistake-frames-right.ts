import { useEffect, useState } from 'react'
import type { Kitchen, Order } from './kitchen'
import { mergeOrders } from './merge-orders'

export function useMessages(kitchen: Kitchen) {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    let waiting: Order[] = []
    let frame = 0

    function show() {
      const news = waiting
      waiting = []
      frame = 0
      setOrders((known) => mergeOrders(known, news))
    }
    const stop = kitchen.listen({
      onMessage(order) {
        waiting.push(order)
        frame ||= requestAnimationFrame(show)
      },
    })
    return () => {
      cancelAnimationFrame(frame)
      stop()
    }
  }, [kitchen])

  return orders
}
