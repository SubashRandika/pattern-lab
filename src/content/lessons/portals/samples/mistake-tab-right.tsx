import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { choices, type Status } from './rooms'

export function RoomMenu({ room, onChoose }: { room: string; onChoose: (status: Status) => void }) {
  const [at, setAt] = useState<DOMRect | null>(null)
  const menu = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (at) menu.current?.querySelector('button')?.focus()
  }, [at])

  return (
    <>
      <button aria-label={`More for room ${room}`} aria-expanded={at !== null} onClick={(event) => { event.stopPropagation(); setAt(event.currentTarget.getBoundingClientRect()) }}>More</button>
      {at && createPortal(
        <ul ref={menu} style={{ position: 'fixed', top: at.bottom, left: at.left }} onClick={(event) => event.stopPropagation()}>
          {choices.map(([label, status]) => (
            <li key={status}><button onClick={() => { onChoose(status); setAt(null) }}>{label}</button></li>
          ))}
        </ul>,
        document.body,
      )}
    </>
  )
}
