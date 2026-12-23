import { createContext, useContext, useEffect, useRef, useState } from 'react'

export type Status = 'Clean' | 'Fault reported' | 'Blocked'

/** Who is on shift. The screen provides it. */
export const ShiftContext = createContext('nobody')

const choices = [['Mark clean', 'Clean'], ['Report a fault', 'Fault reported'], ['Block the room', 'Blocked']] as const

type RoomMenuProps = { room: string; onChoose: (status: Status, by: string) => void }

export function RoomMenu({ room, onChoose }: RoomMenuProps) {
  const by = useContext(ShiftContext)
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
      <button aria-label={`More for room ${room}`} aria-expanded={open} onClick={(event) => { event.stopPropagation(); setOpen(!open) }}>
        More
      </button>
      {open && (
        <ul aria-label={`Room ${room}`} style={{ position: 'absolute', top: '100%', right: 0, zIndex: 10, margin: 0, padding: 4, listStyle: 'none', background: 'white', border: '1px solid' }}>
          {choices.map(([label, status]) => (
            <li key={status}><button onClick={() => { onChoose(status, by); setOpen(false) }}>{label}</button></li>
          ))}
        </ul>
      )}
    </span>
  )
}
