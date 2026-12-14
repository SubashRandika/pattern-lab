import { createContext, use, useCallback, useState, type ReactNode } from 'react'

export type User = { name: string }
export type Product = { id: number; name: string; price: number }

const UserContext = createContext<User>({ name: '' })
const DarkContext = createContext({ dark: false, toggleDark: () => {} })
const BasketContext = createContext<{ basket: string[]; add: (name: string) => void }>({ basket: [], add: () => {} })

function DarkProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  return (
    <DarkContext value={{ dark, toggleDark: () => setDark(!dark) }}>
      <div className={dark ? 'dark' : 'light'}>{children}</div>
    </DarkContext>
  )
}

function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  const add = useCallback((name: string) => setBasket((current) => [...current, name]), [])
  return (
    <BasketContext value={{ basket, add }}>{children}</BasketContext>
  )
}

function Header() {
  return <p>Hello, {use(UserContext).name}</p>
}

function DarkModeButton() {
  const { dark, toggleDark } = use(DarkContext)
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

function BasketBadge() {
  return <p role="status">Basket: {use(BasketContext).basket.length}</p>
}

function ProductCard({ product }: { product: Product }) {
  const { add } = use(BasketContext)
  return <li>{product.name}, €{product.price} <button onClick={() => add(product.name)}>Add {product.name}</button></li>
}

export function Shop({ user, products }: { user: User; products: Product[] }) {
  return (
    <UserContext value={user}>
      <DarkProvider>
        <BasketProvider>
          <Header />
          <DarkModeButton />
          <BasketBadge />
          <ul>{products.map((product) => <ProductCard key={product.id} product={product} />)}</ul>
        </BasketProvider>
      </DarkProvider>
    </UserContext>
  )
}
