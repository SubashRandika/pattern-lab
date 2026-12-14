import { createContext, use, useCallback, useState, type ReactNode } from 'react'

const BasketContext = createContext<string[]>([])
const AddContext = createContext<(name: string) => void>(() => {})

function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  const add = useCallback((name: string) => setBasket((current) => [...current, name]), [])
  return (
    <AddContext value={add}>
      <BasketContext value={basket}>{children}</BasketContext>
    </AddContext>
  )
}

function BasketBadge() {
  return <p role="status">Basket: {use(BasketContext).length}</p>
}

function AddButton({ name }: { name: string }) {
  const add = use(AddContext)
  return <button onClick={() => add(name)}>Add {name}</button>
}

export function Page() {
  return (
    <BasketProvider>
      <BasketBadge />
      <AddButton name="Tea" />
      <AddButton name="Coffee" />
    </BasketProvider>
  )
}
