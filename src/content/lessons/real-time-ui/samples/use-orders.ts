import { useEffect, useReducer, useState } from 'react'
import type { Kitchen, Order } from './kitchen'
import { mergeOrders } from './merge-orders'

type Status = 'connecting' | 'live' | 'offline'

export function useOrders(kitchen: Kitchen) {
  const [orders, setOrders] = useState<Order[]>([])
  const [status, setStatus] = useState<Status>('connecting')
  const [attempt, again] = useReducer((count: number) => count + 1, 0)

  useEffect(() => {
    let connection = 0
    const take = (news: Order[]) =>
      setOrders((known) => mergeOrders(known, news))

    async function catchUp() {
      const mine = ++connection
      try {
        take(await kitchen.loadOrders())
        if (mine === connection) setStatus('live')
      } catch {
        if (mine === connection) setStatus('offline')
      }
    }

    const stop = kitchen.listen({
      onOpen: catchUp,
      onMessage: (order) => take([order]),
      onClose() {
        connection++
        setStatus('offline')
      },
    })
    return () => {
      connection++
      stop()
    }
  }, [kitchen, attempt])

  return { orders, status, again }
}
