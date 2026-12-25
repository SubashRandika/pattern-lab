import { useState, type ReactNode } from 'react'

export function Hall({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('light')
  return (
    <div data-theme={theme}>
      <button onClick={() => setTheme('dark')}>Dark</button>
      {children}
    </div>
  )
}

export function Seat({ name }: { name: string }) {
  return <li style={{ color: 'var(--text)' }}>{name}</li>
}
