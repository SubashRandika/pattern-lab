import { useState } from 'react'

type Props = { orders: readonly string[]; onPack: (order: string) => void }

export function OrderList({ orders, onPack }: Props) {
  const [packed, setPacked] = useState(0)          // hooks first, every time
  if (orders.length === 0) return <p>No orders yet</p>

  const sorted = [...orders].sort()                // a copy, not the props

  function pack(order: string) {                   // changes happen in a handler
    setPacked(packed + 1)
    onPack(order)
  }

  return (
    <>
      <p>Packed: {packed}</p>
      <ul>{sorted.map((order) => <li key={order}>{order} <button onClick={() => pack(order)}>Pack</button></li>)}</ul>
    </>
  )
}
