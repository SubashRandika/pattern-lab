import { createContext, use, useState, type ReactNode } from 'react'

const BasketContext = createContext<string[]>([])
const AddContext = createContext<(name: string) => void>(() => {})

export function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  const add = (name: string) => setBasket((current) => [...current, name])
  return (
    <AddContext value={add}>
      <BasketContext value={basket}>{children}</BasketContext>
    </AddContext>
  )
}

export function BasketBadge() {
  return <p role="status">Basket: {use(BasketContext).length}</p>
}

export function ProductCard({ name }: { name: string }) {
  const add = use(AddContext)
  return <li>{name} <button onClick={() => add(name)}>Add {name}</button></li>
}
