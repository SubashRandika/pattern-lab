import { createContext, use, useState, type ReactNode } from 'react'

const DarkContext = createContext({ dark: false, toggleDark: () => {} })
const UserContext = createContext('')

function DarkProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)
  return <DarkContext value={{ dark, toggleDark: () => setDark(!dark) }}>{children}</DarkContext>
}

function Header() {
  return <p>Hello, {use(UserContext)}</p>
}

function DarkModeButton() {
  const { dark, toggleDark } = use(DarkContext)
  return <button aria-pressed={dark} onClick={toggleDark}>Dark mode</button>
}

function Footer() {
  return <p>Open every day</p>
}

export function Page() {
  return (
    <UserContext value="Ada">
      <DarkProvider>
        <Header />
        <DarkModeButton />
        <Footer />
      </DarkProvider>
    </UserContext>
  )
}
