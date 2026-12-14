import { useState } from 'react'
import { byPrice, type Product } from './products'

export function Search({ products }: { products: Product[] }) {
  const [text, setText] = useState('')

  const change = (value: string) => {
    const start = performance.now()
    setText(value)
    console.log(`Typing took ${(performance.now() - start).toFixed(1)} ms`)
  }

  return (
    <>
      <label>Search <input value={text} onChange={(e) => change(e.target.value)} /></label>
      <Results products={products} text={text} />
    </>
  )
}

function Results({ products, text }: { products: Product[]; text: string }) {
  const found = byPrice(products).filter((p) => p.name.includes(text))
  return <p>{found.length} found</p>
}
