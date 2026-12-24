import { useEffect, useState } from 'react'

export type Dish = {
  id: number
  /** Goes up with every change of this dish. */
  version: number
  name: string
  table: number
  collected: boolean
}

export type Counter = {
  /** A copy of all dishes. It takes a moment to arrive. */
  loadDishes: () => Promise<Dish[]>
  /** Comes back by itself after a break. Returns a function that stops. */
  listen: (listener: {
    onOpen: () => void
    onDish: (dish: Dish) => void
    onClose: () => void
  }) => () => void
}

function merge(known: Dish[], news: Dish[]) {
  const byId = new Map(known.map((dish) => [dish.id, dish]))
  for (const dish of news) {
    const old = byId.get(dish.id)
    if (!old || dish.version > old.version) byId.set(dish.id, dish)
  }
  return [...byId.values()]
}

export function PassScreen({ counter }: { counter: Counter }) {
  const [dishes, setDishes] = useState<Dish[]>([])
  const [live, setLive] = useState(false)

  useEffect(() => {
    let connection = 0
    let loaded = false
    const take = (news: Dish[]) => setDishes((known) => merge(known, news))

    async function catchUp() {
      const mine = ++connection
      if (!loaded) take(await counter.loadDishes())
      loaded = true
      if (mine === connection) setLive(true)
    }

    const stop = counter.listen({
      onOpen: catchUp,
      onDish: (dish) => take([dish]),
      onClose() {
        connection++
        setLive(false)
      },
    })
    return stop
  }, [counter])

  return (
    <>
      <p role="status">{live ? 'Live' : 'Not up to date'}</p>
      <ul>
        {dishes.filter((dish) => !dish.collected).map((dish) => (
          <li key={dish.id}>{dish.name}, table {dish.table}</li>
        ))}
      </ul>
    </>
  )
}
