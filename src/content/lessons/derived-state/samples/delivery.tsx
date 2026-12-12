import { useState } from 'react'

export function Delivery() {
  const [price, setPrice] = useState(20)
  const missing = 50 - price

  return (
    <>
      <button onClick={() => setPrice(price + 15)}>Add a cake for 15</button>
      <p>{missing > 0 ? `Spend ${missing} more for free delivery` : 'Delivery is free'}</p>
    </>
  )
}
