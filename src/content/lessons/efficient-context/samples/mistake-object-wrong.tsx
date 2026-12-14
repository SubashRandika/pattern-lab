import { createContext, use, useState, type ReactNode } from 'react'

const DarkContext = createContext({ dark: false, toggleDark: () => {} })
const BasketContext = createContext<string[]>([])

function ShopProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  const [basket, setBasket] = useState<string[]>([])
  return (
    <DarkContext value={{ dark, toggleDark: () => setDark(!dark) }}>
      <BasketContext value={basket}>
        <button onClick={() => setBasket([...basket, 'Tea'])}>Add Tea</button>
        {children}
      </BasketContext>
    </DarkContext>
  )
}

function DarkModeButton() {
  const { dark, toggleDark } = use(DarkContext)
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

export function Page() {
  return <ShopProvider><DarkModeButton /></ShopProvider>
}
