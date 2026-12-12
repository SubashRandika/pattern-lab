import { useState, type MouseEvent } from 'react'

function Dialog() {
  const [saved, setSaved] = useState(false)
  return (
    <section style={{ background: 'white', color: 'black', padding: 16 }}>
      <h2>Sunset.jpg</h2>
      <button onClick={() => setSaved(true)}>{saved ? 'Saved' : 'Save'}</button>
    </section>
  )
}

function Overlay({ close }: { close: () => void }) {
  const clicked = (event: MouseEvent) => {
    if (event.target === event.currentTarget) close()
  }
  return (
    <div onClick={clicked} style={{ background: 'gray', padding: 32 }}>
      <Dialog />
    </div>
  )
}

export function App() {
  const [open, setOpen] = useState(true)
  if (!open) return <button onClick={() => setOpen(true)}>Show the photo</button>
  return <Overlay close={() => setOpen(false)} />
}
