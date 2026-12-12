import { useState } from 'react'
import { orders, type Order } from './orders'

function PackingList({ orders }: { orders: Order[] }) {
  return <p>Pack first: {orders[0]?.customer}</p>
}

function OrderList({ orders }: { orders: Order[] }) {
  orders.sort((a, b) => b.placed - a.placed)
  return <ul>{orders.map((order) => <li key={order.id}>{order.customer}</li>)}</ul>
}

export function App() {
  const [note, setNote] = useState('')
  return (
    <>
      <PackingList orders={orders} />
      <OrderList orders={orders} />
      <input aria-label="Note" value={note} onChange={(event) => setNote(event.target.value)} />
    </>
  )
}
