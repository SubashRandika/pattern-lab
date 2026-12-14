import { Profiler, useState } from 'react'
import { byPrice, type Product } from './products'

export function Search({ products }: { products: Product[] }) {
  const [text, setText] = useState('')

  return (
    <>
      <label>Search <input value={text} onChange={(e) => setText(e.target.value)} /></label>
      <Profiler id="Results" onRender={(id, phase, ms) => console.log(`${id} (${phase}) took ${ms.toFixed(1)} ms`)}>
        <Results products={products} text={text} />
      </Profiler>
    </>
  )
}

function Results({ products, text }: { products: Product[]; text: string }) {
  const found = byPrice(products).filter((p) => p.name.includes(text))
  return <p>{found.length} found</p>
}
