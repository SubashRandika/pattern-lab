import { useState } from 'react'
import { start, type Item } from './goods'

export function Basket() {
  const [items, setItems] = useState(start)
  const [total, setTotal] = useState(19)

  const add = (item: Item) => {
    setItems([...items, item])
    setTotal(total + item.price)
  }
  const removeLast = () => setItems(items.slice(0, -1))

  return (
    <>
      <p>{items.length} items, total: {total}</p>
      <button onClick={() => add({ name: 'Bread', price: 3 })}>Add bread</button>
      <button onClick={removeLast}>Remove the last one</button>
    </>
  )
}
