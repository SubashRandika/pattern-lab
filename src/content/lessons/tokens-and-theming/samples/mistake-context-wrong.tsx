import { createContext, use, useState, type ReactNode } from 'react'

const Theme = createContext('light')

export function Hall({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('light')
  return (
    <Theme value={theme}>
      <button onClick={() => setTheme('dark')}>Dark</button>
      {children}
    </Theme>
  )
}

export function Seat({ name }: { name: string }) {
  const dark = use(Theme) === 'dark'
  return <li style={{ color: dark ? '#f2b8ae' : '#15181e' }}>{name}</li>
}
