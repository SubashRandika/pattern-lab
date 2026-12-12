import { useState } from 'react'

export function Offer() {
  const [amount, setAmount] = useState(1)
  const [price] = useState(amount * 10)
  const total = amount * 10

  return <button onClick={() => setAmount(amount + 1)}>{amount} for {price}, or {total}</button>
}
