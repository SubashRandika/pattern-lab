import { memo, useCallback, useState } from 'react'

const products = ['Tea', 'Coffee', 'Cocoa']

const Product = memo(function Product({ name, onAdd }: { name: string; onAdd: (name: string) => void }) {
  return <li><button onClick={() => onAdd(name)}>Add {name}</button></li>
})

export function Shop() {
  const [basket, setBasket] = useState<string[]>([])
  const add = useCallback((name: string) => setBasket([...basket, name]), [basket])
  return (
    <>
      <p>{basket.length} in the basket</p>
      <ul>{products.map((name) => <Product key={name} name={name} onAdd={add} />)}</ul>
    </>
  )
}
