import { Profiler, useMemo, useState, type ProfilerOnRenderCallback } from 'react'
import { byPrice, makeProducts, type Product } from './products'

const all = makeProducts(20000)
const log: ProfilerOnRenderCallback = (id, phase, actualDuration) => console.log(`${id} (${phase}): ${actualDuration.toFixed(1)} ms`)

export function Search({ products = all }: { products?: Product[] }) {
  const [text, setText] = useState('')
  return (
    <>
      <label>Search <input value={text} onChange={(e) => setText(e.target.value)} /></label>
      <Profiler id="Results" onRender={log}><Results products={products} text={text} /></Profiler>
    </>
  )
}

function Results({ products, text }: { products: Product[]; text: string }) {
  const sorted = useMemo(() => byPrice(products), [products])
  const found = sorted.filter((p) => p.name.toLowerCase().includes(text.toLowerCase()))
  return <ul>{found.slice(0, 20).map((p) => <li key={p.id}>{p.name}, {p.price}</li>)}</ul>
}
