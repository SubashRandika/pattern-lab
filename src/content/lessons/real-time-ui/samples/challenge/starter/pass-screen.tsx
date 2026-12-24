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

export function PassScreen({ counter }: { counter: Counter }) {
  const [dishes, setDishes] = useState<Dish[]>([])
  const [live, setLive] = useState(false)

  useEffect(() => {
    counter.loadDishes().then((copy) => setDishes(copy))
    counter.listen({
      onOpen: () => setLive(true),
      onDish: (dish) => setDishes((known) => [...known, dish]),
      onClose: () => {},
    })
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
