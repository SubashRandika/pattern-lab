import { StrictMode, useState } from 'react'

const orders = [
  { id: 'a1', customer: 'Ada' },
  { id: 'b2', customer: 'Bo' },
  { id: 'c3', customer: 'Cleo' },
]

let lineNumber = 0

function OrderList() {
  return (
    <ul>
      {orders.map((order) => {
        lineNumber = lineNumber + 1
        return <li key={order.id}>{lineNumber}. {order.customer}</li>
      })}
    </ul>
  )
}

function Page() {
  const [note, setNote] = useState('')
  return (
    <>
      <OrderList />
      <label>Note <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
    </>
  )
}

export function App() {
  return <StrictMode><Page /></StrictMode>
}
