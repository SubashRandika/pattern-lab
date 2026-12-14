import { createContext, use, useCallback, useState, type ReactNode } from 'react'
import { products, type Product } from './products'

const BasketContext = createContext<string[]>([])
const AddContext = createContext<(name: string) => void>(() => {})

function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  const add = useCallback((name: string) => setBasket((current) => [...current, name]), [])
  return <AddContext value={add}><BasketContext value={basket}>{children}</BasketContext></AddContext>
}

function ProductCard({ product }: { product: Product }) {
  const add = use(AddContext)
  return <li>{product.name} <button onClick={() => add(product.name)}>Add {product.name}</button></li>
}

function BasketCount() {
  return <p role="status">Basket: {use(BasketContext).length}</p>
}

function Catalogue() {
  return (
    <section>
      <BasketCount />
      <ul>{products.map((product) => <ProductCard key={product.id} product={product} />)}</ul>
    </section>
  )
}

export function Page() {
  return <BasketProvider><Catalogue /></BasketProvider>
}
