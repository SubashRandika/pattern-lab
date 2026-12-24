// A small stand-in for a server with a live connection. Like a real one,
// it takes time to answer, and nobody hears what it says during a break.

export type Order = {
  id: number
  /** Goes up with every change of this order. */
  version: number
  dish: string
  table: number
  served: boolean
}

type Listener = {
  /** The connection is there, for the first time or again. */
  onOpen?: () => void
  onMessage: (order: Order) => void
  onClose?: () => void
}

export type Kitchen = {
  loadOrders: () => Promise<Order[]>
  /** Listens, and comes back by itself after a break. Returns `stop`. */
  listen: (listener: Listener) => () => void
}

const dishes = ['Fish', 'Salad', 'Soup', 'Pasta']

export function createKitchen() {
  let wifi = true
  let saved: Order[] = [
    { id: 1, version: 1, dish: 'Soup', table: 4, served: false },
    { id: 2, version: 1, dish: 'Pasta', table: 2, served: false },
  ]
  const listeners = new Set<Listener>()
  const connected = new Set<Listener>()

  function connect(listener: Listener) {
    setTimeout(() => {
      if (!wifi || !listeners.has(listener)) return
      connected.add(listener)
      listener.onOpen?.()
    }, 300)
  }

  function save(order: Order, times = 1) {
    saved = [...saved.filter(({ id }) => id !== order.id), order]
    for (const listener of connected) {
      for (let n = 1; n <= times; n++) {
        setTimeout(() => {
          if (connected.has(listener)) listener.onMessage(order)
        }, 100 * n)
      }
    }
  }

  return {
    /** The copy is made now, and arrives a little later. */
    loadOrders() {
      const copy = saved
      return new Promise<Order[]>((resolve, reject) => {
        setTimeout(() => {
          if (wifi) resolve(copy)
          else reject(new Error('No connection'))
        }, 500)
      })
    },

    listen(listener: Listener) {
      listeners.add(listener)
      connect(listener)
      return () => {
        listeners.delete(listener)
        connected.delete(listener)
      }
    },

    // The world outside: guests, waiters and the Wi-Fi.
    order(times = 1) {
      const id = saved.length + 1
      const dish = dishes[(id - 3) % dishes.length]!
      save({ id, version: 1, dish, table: id + 2, served: false }, times)
    },
    serve(id: number) {
      const order = saved.find((one) => one.id === id)!
      save({ ...order, version: order.version + 1, served: true })
    },
    setWifi(on: boolean) {
      if (on === wifi) return
      wifi = on
      if (on) return listeners.forEach(connect)
      const lost = [...connected]
      connected.clear()
      lost.forEach((listener) => listener.onClose?.())
    },
  }
}

export const kitchen = createKitchen()
