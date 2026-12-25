import { useState } from 'react'

const styles = `
[data-theme='light'] { --page: #ffffff; --text: #15181e }
[data-theme='dark'] { --page: #0b0d12; --text: #f2b8ae }
.panel { background: var(--page); color: var(--text) }
`

export function Page() {
  const [dark, setDark] = useState(false)
  return (
    <div data-theme={dark ? 'dark' : 'light'}>
      <style>{styles}</style>
      <button aria-pressed={dark} onClick={() => setDark(!dark)}>Dark</button>
      <section className="panel"><h2>Winter Sky</h2></section>
    </div>
  )
}
