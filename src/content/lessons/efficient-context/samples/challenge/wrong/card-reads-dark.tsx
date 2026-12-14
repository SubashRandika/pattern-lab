import { createContext, use, useCallback, useState, type ReactNode } from 'react'

export type User = { name: string }
export type Product = { id: number; name: string; price: number }

const UserContext = createContext<User>({ name: '' })
const DarkContext = createContext({ dark: false, toggleDark: () => {} })
const BasketContext = createContext<string[]>([])
const AddContext = createContext<(name: string) => void>(() => {})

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
    <AddContext value={add}>
      <BasketContext value={basket}>{children}</BasketContext>
    </AddContext>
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
  return <p role="status">Basket: {use(BasketContext).length}</p>
}

function ProductCard({ product }: { product: Product }) {
  const add = use(AddContext)
  const { dark } = use(DarkContext)
  return <li className={dark ? 'card-dark' : 'card'}>{product.name}, €{product.price} <button onClick={() => add(product.name)}>Add {product.name}</button></li>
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
