import { createContext, use, useCallback, useMemo, useState, type ReactNode } from 'react'

const DarkContext = createContext({ dark: false, toggleDark: () => {} })
const BasketContext = createContext<string[]>([])

function ShopProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  const [basket, setBasket] = useState<string[]>([])
  const toggleDark = useCallback(() => setDark((current) => !current), [])
  const darkValue = useMemo(() => ({ dark, toggleDark }), [dark, toggleDark])
  return (
    <DarkContext value={darkValue}>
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
