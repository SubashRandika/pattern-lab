import { createContext, use, useState, type ReactNode } from 'react'

const DarkContext = createContext({ dark: false, toggleDark: () => {} })
const BasketContext = createContext<{ basket: string[]; add: (name: string) => void }>({ basket: [], add: () => {} })

function DarkProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  return <DarkContext value={{ dark, toggleDark: () => setDark(!dark) }}>{children}</DarkContext>
}

function BasketProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<string[]>([])
  return <BasketContext value={{ basket, add: (name) => setBasket([...basket, name]) }}>{children}</BasketContext>
}

function DarkModeButton() {
  const { dark, toggleDark } = use(DarkContext)
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

function BasketBadge() {
  return <p role="status">Basket: {use(BasketContext).basket.length}</p>
}

export function Page() {
  return (
    <DarkProvider>
      <BasketProvider>
        <DarkModeButton />
        <BasketBadge />
      </BasketProvider>
    </DarkProvider>
  )
}
