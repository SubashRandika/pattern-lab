import { useState } from 'react'

export function Basket() {
  const [prices, setPrices] = useState([4, 6])

  const total = prices.reduce((sum, price) => sum + price, 0)
  const free = total >= 20

  return (
    <>
      <button onClick={() => setPrices([...prices, 10])}>Add one for 10</button>
      <p>{prices.length} items, total: {total}{free && ', with free delivery'}</p>
    </>
  )
}
