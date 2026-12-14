import { createContext, memo, use, useMemo, useState, type ReactNode } from 'react'
import { products, type Product } from './products'

type Shop = { user: string; dark: boolean; basket: string[]; add: (name: string) => void; toggleDark: () => void }
const ShopContext = createContext<Shop | null>(null)
const useShop = () => use(ShopContext)!

function ShopProvider({ user, children }: { user: string; children: ReactNode }) {
  const [dark, setDark] = useState(false)
  const [basket, setBasket] = useState<string[]>([])
  const value = useMemo(
    () => ({ user, dark, basket, add: (name: string) => setBasket([...basket, name]), toggleDark: () => setDark(!dark) }),
    [user, dark, basket],
  )
  return <ShopContext value={value}><div className={dark ? 'dark' : 'light'}>{children}</div></ShopContext>
}

function Header() {
  return <p>Hello, {useShop().user}</p>
}

function DarkModeButton() {
  const { dark, toggleDark } = useShop()
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

function BasketBadge() {
  return <p role="status">Basket: {useShop().basket.length}</p>
}

const ProductCard = memo(function ProductCard({ product }: { product: Product }) {
  const { add } = useShop()
  return <li>{product.name} <button onClick={() => add(product.name)}>Add {product.name}</button></li>
})

export function Page() {
  return (
    <ShopProvider user="Ada">
      <Header />
      <DarkModeButton />
      <BasketBadge />
      <ul>{products.map((product) => <ProductCard key={product.id} product={product} />)}</ul>
    </ShopProvider>
  )
}
