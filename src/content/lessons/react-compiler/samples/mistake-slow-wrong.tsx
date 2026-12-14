import { useState } from 'react'
import { summarise, type Order } from './orders'

export function Report({ orders }: { orders: Order[] }) {
  const [query, setQuery] = useState('')
  const rows = summarise(orders).filter((row) => row.customer.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <label>Customer <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <ul>{rows.map((row) => <li key={row.customer}>{row.customer}: €{row.total}</li>)}</ul>
    </>
  )
}
