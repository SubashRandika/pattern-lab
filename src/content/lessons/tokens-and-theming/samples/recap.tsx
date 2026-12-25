import { useEffect, useState } from 'react'

export const tokens = `
:root {
  color-scheme: light dark;
  --page: light-dark(#ffffff, #0b0d12);
  --text: light-dark(#15181e, #f2b8ae);
}
[data-theme='light'] { color-scheme: light }
[data-theme='dark'] { color-scheme: dark }
body, [data-theme] { background: var(--page); color: var(--text) }
`

export function ThemeButton() {
  const [theme, setTheme] = useState('system')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  return <button onClick={() => setTheme('dark')}>Dark</button>
}
