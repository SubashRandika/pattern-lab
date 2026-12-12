import { useState } from 'react'
import { orders, type Order } from './orders'

let lineNumber = 0

function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul>
      {orders.map((order) => {
        lineNumber = lineNumber + 1
        return <li key={order.id}>{lineNumber}. {order.customer}</li>
      })}
    </ul>
  )
}

export function App() {
  const [note, setNote] = useState('')
  return (
    <>
      <OrderList orders={orders} />
      <input aria-label="Note" value={note} onChange={(event) => setNote(event.target.value)} />
    </>
  )
}
