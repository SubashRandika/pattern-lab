import { useContext, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { choices, type Status } from './rooms'
import { ShiftContext } from './shift'

type RoomMenuProps = { room: string; onChoose: (status: Status, by: string) => void }

export function RoomMenu({ room, onChoose }: RoomMenuProps) {
  const by = useContext(ShiftContext)
  const [at, setAt] = useState<DOMRect | null>(null)
  const more = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!at) return
    function outside(event: PointerEvent) {
      const target = event.target as Node
      if (!more.current?.contains(target) && !menu.current?.contains(target)) setAt(null)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [at])

  return (
    <>
      <button ref={more} aria-label={`More for room ${room}`} aria-expanded={at !== null}
        onClick={(event) => { event.stopPropagation(); setAt(at ? null : event.currentTarget.getBoundingClientRect()) }}>
        More
      </button>
      {at && createPortal(
        <ul ref={menu} aria-label={`Room ${room}`} onClick={(event) => event.stopPropagation()}
          style={{ position: 'fixed', top: at.bottom, left: at.left, margin: 0, padding: 4, listStyle: 'none', background: 'white', border: '1px solid' }}>
          {choices.map(([label, status]) => (
            <li key={status}><button onClick={() => { onChoose(status, by); setAt(null) }}>{label}</button></li>
          ))}
        </ul>,
        document.body,
      )}
    </>
  )
}
