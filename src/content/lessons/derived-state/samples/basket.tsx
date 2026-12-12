import { useState } from 'react'

const start = [{ name: 'Tea', price: 4 }, { name: 'Cake', price: 6 }, { name: 'Honey', price: 9 }]

export function Basket() {
  const [items, setItems] = useState(start)
  const [text, setText] = useState('')

  const total = items.reduce((sum, item) => sum + item.price, 0)
  const found = items.filter((item) => item.name.toLowerCase().includes(text.toLowerCase()))

  return (
    <>
      <input aria-label="Find in the basket" value={text} onChange={(event) => setText(event.target.value)} />
      {found.map(({ name }) => (
        <button key={name} onClick={() => setItems(items.filter((item) => item.name !== name))}>Remove {name}</button>
      ))}
      <p>{found.length} of {items.length} shown, total: {total}</p>
    </>
  )
}
