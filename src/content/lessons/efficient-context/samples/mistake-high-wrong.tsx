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

function Catalogue({ count }: { count: number }) {
  return (
    <section>
      <p role="status">Basket: {count}</p>
      <ul>{products.map((product) => <ProductCard key={product.id} product={product} />)}</ul>
    </section>
  )
}

function Store() {
  const basket = use(BasketContext)
  return <Catalogue count={basket.length} />
}

export function Page() {
  return <BasketProvider><Store /></BasketProvider>
}
