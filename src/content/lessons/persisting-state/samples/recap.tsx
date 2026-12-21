import { useState } from 'react'

function readTheme() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem('theme') ?? 'null')
    return saved === 'light' || saved === 'dark' ? saved : 'dark'
  } catch {
    return 'dark' // broken, or a browser that keeps nothing
  }
}

export function ThemeButton() {
  const [theme, setTheme] = useState(readTheme)
  function choose(next: 'light' | 'dark') {
    setTheme(next)
    try {
      localStorage.setItem('theme', JSON.stringify(next))
    } catch { /* The theme changes all the same. */ }
  }
  return <button onClick={() => choose(theme === 'dark' ? 'light' : 'dark')}>Theme: {theme}</button>
}
