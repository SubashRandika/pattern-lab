import { useState } from 'react'
import { createPortal } from 'react-dom'

export function ShowPanel() {
  const [running, setRunning] = useState(false)
  return (
    <section className="panel">
      <h2>Winter Sky</h2>
      <label>Announcement <input defaultValue="Welcome" /></label>
      <button className="action" onClick={() => setRunning(!running)}>
        {running ? 'End the show' : 'Start the show'}
      </button>
    </section>
  )
}

export function LampMenu() {
  const [open, setOpen] = useState(false)
  const lamps = ['Aisle', 'Stairs', 'Doors']
  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Lamps</button>
      {open && createPortal(
        <div className="menu" role="group" aria-label="Lamps">
          {lamps.map((lamp) => (
            <label key={lamp}><input type="checkbox" /> {lamp}</label>
          ))}
        </div>, document.body)}
    </>
  )
}

export function FoyerScreen() {
  return (
    <section className="panel" data-theme="light">
      <h2>On the screen in the foyer</h2>
      <p>Next show: 20:00</p>
    </section>
  )
}
