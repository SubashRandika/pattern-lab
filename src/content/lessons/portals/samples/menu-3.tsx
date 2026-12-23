import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { choices, type Status } from './rooms'

export function RoomMenu({ room, onChoose }: { room: string; onChoose: (status: Status) => void }) {
  const [at, setAt] = useState<DOMRect | null>(null)
  const box = useRef<HTMLSpanElement>(null)
  const menu = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!at) return
    function outside(event: PointerEvent) {
      const target = event.target as Node
      if (!box.current?.contains(target) && !menu.current?.contains(target)) setAt(null)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [at])

  return (
    <span ref={box}>
      <button aria-label={`More for room ${room}`} aria-expanded={at !== null} onClick={(event) => { event.stopPropagation(); setAt(at ? null : event.currentTarget.getBoundingClientRect()) }}>More</button>
      {at && createPortal(
        <ul ref={menu} style={{ position: 'fixed', top: at.bottom, left: at.left, margin: 0, background: 'white' }}>
          {choices.map(([label, status]) => (
            <li key={status}><button onClick={() => { onChoose(status); setAt(null) }}>{label}</button></li>
          ))}
        </ul>,
        document.body,
      )}
    </span>
  )
}
