import { useState } from 'react'
import { orders, type Order } from './orders'

function OrderList({ orders }: { orders: Order[] }) {
  const [search, setSearch] = useState('')
  if (orders.length === 0) return <p>No orders yet</p>
  const [showAll, setShowAll] = useState(false)

  const found = orders.filter((order) => order.customer.includes(search))
  return (
    <>
      <input aria-label="Search" value={search} onChange={(event) => setSearch(event.target.value)} />
      <ul>{(showAll ? found : found.slice(0, 2)).map((order) => <li key={order.id}>{order.customer}</li>)}</ul>
      <button onClick={() => setShowAll(true)}>Show all</button>
    </>
  )
}

export function App() {
  const [received, setReceived] = useState<Order[]>([])
  return (
    <>
      <OrderList orders={received} />
      <button onClick={() => setReceived(orders)}>Receive orders</button>
    </>
  )
}
