import { Profiler, useState, type ProfilerOnRenderCallback } from 'react'
import { byPrice, type Product } from './products'

const log: ProfilerOnRenderCallback = (id, phase, actualDuration) => console.log(`${id} (${phase}): ${actualDuration.toFixed(1)} ms`)

export function Search({ products }: { products: Product[] }) {
  const [text, setText] = useState('')
  return (
    <>
      <label>Search <input value={text} onChange={(e) => setText(e.target.value)} /></label>
      <Profiler id="Results" onRender={log}><Results products={products} text={text} /></Profiler>
      <Profiler id="Basket" onRender={log}><Basket /></Profiler>
    </>
  )
}

function Results({ products, text }: { products: Product[]; text: string }) {
  const found = byPrice(products).filter((p) => p.name.toLowerCase().includes(text.toLowerCase()))
  return <ul>{found.slice(0, 20).map((p) => <li key={p.id}>{p.name}, {p.price}</li>)}</ul>
}

function Basket() {
  return <aside>Your basket is empty</aside>
}
