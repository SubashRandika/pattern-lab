import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export type Status = 'Clean' | 'Fault reported' | 'Blocked'

/** Who is on shift. The screen provides it. */
export const ShiftContext = createContext('nobody')

const choices = [['Mark clean', 'Clean'], ['Report a fault', 'Fault reported'], ['Block the room', 'Blocked']] as const

type RoomMenuProps = { room: string; onChoose: (status: Status, by: string) => void }

export function RoomMenu({ room, onChoose }: RoomMenuProps) {
  const by = useContext(ShiftContext)
  const [at, setAt] = useState<DOMRect | null>(null)
  const more = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)

  function close() {
    setAt(null)
    more.current?.focus()
  }

  useEffect(() => {
    if (!at) return
    menu.current?.querySelector('button')?.focus()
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
        onClick={(event) => { event.stopPropagation(); if (at) close(); else setAt(event.currentTarget.getBoundingClientRect()) }}>
        More
      </button>
      {at && createPortal(
        <ul ref={menu} aria-label={`Room ${room}`} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === 'Escape') close() }}
          style={{ position: 'fixed', top: at.bottom, left: at.left, margin: 0, padding: 4, listStyle: 'none', background: 'white', border: '1px solid' }}>
          {choices.map(([label, status]) => (
            <li key={status}><button onClick={() => { onChoose(status, by); close() }}>{label}</button></li>
          ))}
        </ul>,
        document.body,
      )}
    </>
  )
}
