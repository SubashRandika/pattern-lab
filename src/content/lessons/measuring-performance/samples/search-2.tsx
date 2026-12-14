import { memo, useState } from 'react'
import { byPrice, type Product } from './products'

export function Search({ products }: { products: Product[] }) {
  const [text, setText] = useState('')
  return (
    <>
      <label>Search <input value={text} onChange={(e) => setText(e.target.value)} /></label>
      <Results products={products} text={text} />
      <Basket />
    </>
  )
}

const Results = memo(function Results({ products, text }: { products: Product[]; text: string }) {
  const found = byPrice(products).filter((p) => p.name.toLowerCase().includes(text.toLowerCase()))
  return <ul>{found.slice(0, 20).map((p) => <li key={p.id}>{p.name}, {p.price}</li>)}</ul>
})

const Basket = memo(function Basket() {
  return <aside>Your basket is empty</aside>
})
