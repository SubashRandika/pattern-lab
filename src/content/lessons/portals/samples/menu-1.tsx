import { useEffect, useRef, useState } from 'react'
import { choices, type Status } from './rooms'

export function RoomMenu({ room, onChoose }: { room: string; onChoose: (status: Status) => void }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    function outside(event: PointerEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  return (
    <span ref={box} style={{ position: 'relative' }}>
      <button aria-label={`More for room ${room}`} aria-expanded={open} onClick={(event) => { event.stopPropagation(); setOpen(!open) }}>More</button>
      {open && (
        <ul style={{ position: 'absolute', top: '100%', right: 0, zIndex: 10, margin: 0, background: 'white' }} onClick={(event) => event.stopPropagation()}>
          {choices.map(([label, status]) => (
            <li key={status}><button onClick={() => { onChoose(status); setOpen(false) }}>{label}</button></li>
          ))}
        </ul>
      )}
    </span>
  )
}
