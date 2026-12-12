import { useState } from 'react'

type Product = { id: number; name: string; price: number }

export function Products({ products }: { products: Product[] }) {
  const [chosenId, setChosenId] = useState<number | null>(null)
  const chosen = products.find((p) => p.id === chosenId)
  return (
    <>
      {products.map((p) => <button key={p.id} onClick={() => setChosenId(p.id)}>{p.name}</button>)}
      {chosen && <p>{chosen.name} costs {chosen.price}</p>}
    </>
  )
}
