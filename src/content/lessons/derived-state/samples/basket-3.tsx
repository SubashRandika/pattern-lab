import { useEffect, useState } from 'react'
import { start } from './goods'

export function Basket() {
  const [items, setItems] = useState(start)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    setTotal(items.reduce((sum, item) => sum + item.price, 0))
  }, [items])

  return (
    <>
      <p>{items.length} items, total: {total}</p>
      <button onClick={() => setItems([...items, { name: 'Bread', price: 3 }])}>Add bread</button>
      <button onClick={() => setItems(items.slice(0, -1))}>Remove the last one</button>
    </>
  )
}
