import { createContext, use, useCallback, useState, type ReactNode } from 'react'

export type User = { name: string }
export type Product = { id: number; name: string; price: number }

type ShopValue = { user: User; basket: string[]; add: (name: string) => void }
const ShopContext = createContext<ShopValue>({ user: { name: '' }, basket: [], add: () => {} })
const DarkContext = createContext({ dark: false, toggleDark: () => {} })

function DarkProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  return (
    <DarkContext value={{ dark, toggleDark: () => setDark(!dark) }}>
      <div className={dark ? 'dark' : 'light'}>{children}</div>
    </DarkContext>
  )
}

function ShopProvider({ user, children }: { user: User; children: ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  const add = useCallback((name: string) => setBasket((current) => [...current, name]), [])
  return (
    <ShopContext value={{ user, basket, add }}>{children}</ShopContext>
  )
}

function Header() {
  return <p>Hello, {use(ShopContext).user.name}</p>
}

function DarkModeButton() {
  const { dark, toggleDark } = use(DarkContext)
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

function BasketBadge() {
  return <p role="status">Basket: {use(ShopContext).basket.length}</p>
}

function ProductCard({ product }: { product: Product }) {
  const { add } = use(ShopContext)
  return <li>{product.name}, €{product.price} <button onClick={() => add(product.name)}>Add {product.name}</button></li>
}

export function Shop({ user, products }: { user: User; products: Product[] }) {
  return (
    <DarkProvider>
      <ShopProvider user={user}>
          <Header />
          <DarkModeButton />
          <BasketBadge />
          <ul>{products.map((product) => <ProductCard key={product.id} product={product} />)}</ul>
      </ShopProvider>
    </DarkProvider>
  )
}
