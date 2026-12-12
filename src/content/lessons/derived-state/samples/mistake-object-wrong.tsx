import { useState } from 'react'

type Product = { id: number; name: string; price: number }

export function Products({ products }: { products: Product[] }) {
  const [chosen, setChosen] = useState<Product | null>(null)
  return (
    <>
      {products.map((p) => <button key={p.id} onClick={() => setChosen(p)}>{p.name}</button>)}
      {chosen && <p>{chosen.name} costs {chosen.price}</p>}
    </>
  )
}
