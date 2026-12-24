import { useState } from 'react'
import type { Order } from './kitchen'

type Props = { orders: Order[]; onServe: (id: number) => void }

export function OrderList({ orders, onServe }: Props) {
  const newest = orders.at(-1)?.id ?? 0
  const [shown, setShown] = useState(newest)
  const waiting = orders.filter(({ id }) => id > shown).length
  const newestFirst = orders.filter(({ id }) => id <= shown).reverse()

  return (
    <>
      <button disabled={waiting === 0} onClick={() => setShown(newest)}>
        Show {waiting} new
      </button>
      {newestFirst.map(({ id, dish }) => (
        <button key={id} onClick={() => onServe(id)}>{dish} is served</button>
      ))}
    </>
  )
}
