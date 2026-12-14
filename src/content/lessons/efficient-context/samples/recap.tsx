import { createContext, use, useCallback, useState, type ReactNode } from 'react'

const BasketContext = createContext<string[]>([])
const AddContext = createContext<(name: string) => void>(() => {})

export function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  const add = useCallback((name: string) => setBasket((current) => [...current, name]), [])
  return (
    <AddContext value={add}>
      <BasketContext value={basket}>{children}</BasketContext>
    </AddContext>
  )
}

export function BasketBadge() {
  return <p role="status">Basket: {use(BasketContext).length}</p>
}

export function AddButton({ name }: { name: string }) {
  const add = use(AddContext)
  return <button onClick={() => add(name)}>Add {name}</button>
}
