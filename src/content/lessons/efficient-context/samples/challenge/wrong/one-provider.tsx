import { createContext, use, useCallback, useState, type ReactNode } from 'react'

export type User = { name: string }
export type Product = { id: number; name: string; price: number }

const AccountContext = createContext({ user: { name: '' } as User, dark: false, toggleDark: () => {} })
const BasketContext = createContext<string[]>([])
const AddContext = createContext<(name: string) => void>(() => {})

function ShopProvider({ user, children }: { user: User; children: ReactNode }) {
  const [dark, setDark] = useState(false)
  const [basket, setBasket] = useState<string[]>([])
  const add = useCallback((name: string) => setBasket((current) => [...current, name]), [])
  return (
    <AccountContext value={{ user, dark, toggleDark: () => setDark(!dark) }}>
      <AddContext value={add}>
        <BasketContext value={basket}>
          <div className={dark ? 'dark' : 'light'}>{children}</div>
        </BasketContext>
      </AddContext>
    </AccountContext>
  )
}

function Header() {
  return <p>Hello, {use(AccountContext).user.name}</p>
}

function DarkModeButton() {
  const { dark, toggleDark } = use(AccountContext)
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

function BasketBadge() {
  return <p role="status">Basket: {use(BasketContext).length}</p>
}

function ProductCard({ product }: { product: Product }) {
  const add = use(AddContext)
  return <li>{product.name}, €{product.price} <button onClick={() => add(product.name)}>Add {product.name}</button></li>
}

export function Shop({ user, products }: { user: User; products: Product[] }) {
  return (
    <ShopProvider user={user}>
          <Header />
          <DarkModeButton />
          <BasketBadge />
          <ul>{products.map((product) => <ProductCard key={product.id} product={product} />)}</ul>
    </ShopProvider>
  )
}
