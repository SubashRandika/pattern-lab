import { createContext, use, useState } from 'react'

export type User = { name: string }
export type Product = { id: number; name: string; price: number }

type ShopValue = { user: User; dark: boolean; basket: string[]; add: (name: string) => void; toggleDark: () => void }

const ShopContext = createContext<ShopValue | null>(null)

function useShop() {
  const shop = use(ShopContext)
  if (!shop) throw new Error('useShop must be used inside the shop.')
  return shop
}

function Header() {
  return <p>Hello, {useShop().user.name}</p>
}

function DarkModeButton() {
  const { dark, toggleDark } = useShop()
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

function BasketBadge() {
  return <p role="status">Basket: {useShop().basket.length}</p>
}

function ProductCard({ product }: { product: Product }) {
  const { add } = useShop()
  return <li>{product.name}, €{product.price} <button onClick={() => add(product.name)}>Add {product.name}</button></li>
}

export function Shop({ user, products }: { user: User; products: Product[] }) {
  const [dark, setDark] = useState(false)
  const [basket, setBasket] = useState<string[]>([])
  const value = { user, dark, basket, add: (name: string) => setBasket([...basket, name]), toggleDark: () => setDark(!dark) }
  return (
    <ShopContext value={value}>
      <div className={dark ? 'dark' : 'light'}>
        <Header />
        <DarkModeButton />
        <BasketBadge />
        <ul>{products.map((product) => <ProductCard key={product.id} product={product} />)}</ul>
      </div>
    </ShopContext>
  )
}
