import { useState } from 'react'

type Product = { id: number; name: string; price: number }

export function Products({ products }: { products: Product[] }) {
  const [chosenId, setChosenId] = useState<Product['id'] | null>(null)
  const chosen = products.find((product) => product.id === chosenId)

  return (
    <>
      {products.map(({ id, name }) => <button key={id} aria-pressed={id === chosenId} onClick={() => setChosenId(id)}>{name}</button>)}
      <p>{chosen ? `${chosen.name} costs ${chosen.price}` : 'Nothing chosen'}</p>
    </>
  )
}
