import { useState } from 'react'
import { createPortal } from 'react-dom'

const styles = `
:root, [data-theme='light'] {
  color-scheme: light;
  --page: #ffffff; --text: #15181e; --hint: #565d6b;
  --accent: #1f5fd6; --on-accent: #ffffff;
}
[data-theme='dark'] {
  color-scheme: dark;
  --page: #0b0d12; --text: #f2b8ae; --hint: #b9867e;
  --accent: #f2b8ae; --on-accent: #0b0d12;
}
:root, [data-theme] { --button: var(--accent) }
.desk, .menu { background: var(--page); color: var(--text); padding: 12px }
.foyer { background: var(--page); padding: 12px }
.hint { color: var(--hint) }
.main { background: var(--button); color: var(--on-accent) }
`

export function Desk() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  const theme = dark ? 'dark' : 'light'
  return (
    <div className="desk" data-theme={theme}>
      <style>{styles}</style>
      <h2>Winter Sky</h2>
      <button aria-pressed={dark} onClick={() => setDark(!dark)}>Dark</button>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Lamps</button>
      <label>Announcement <input defaultValue="Welcome" /></label>
      <p className="hint">The doors close at 20:00.</p>
      <button className="main">Start the show</button>
      {open && createPortal(
        <div className="menu" data-theme={theme}
          role="group" aria-label="Lamps">
          <label><input type="checkbox" /> Aisle</label>
          <label><input type="checkbox" /> Stairs</label>
        </div>, document.body)}
      <section className="foyer" data-theme="light" aria-label="Foyer">
        <p>Next show: 20:00</p>
        <button className="main">Book a seat</button>
      </section>
    </div>
  )
}
