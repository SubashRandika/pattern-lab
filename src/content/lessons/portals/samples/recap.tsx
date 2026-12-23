import { useRef, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { choices, type Status } from './rooms'
import { useOutside } from './use-outside'

export function RoomMenu({ onChoose }: { onChoose: (status: Status) => void }) {
  const [at, setAt] = useState<DOMRect | null>(null)
  const more = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  useOutside([more, menu], () => setAt(null), at !== null)
  const stop = (event: MouseEvent) => event.stopPropagation()

  return (
    <>
      <button ref={more} onClick={(event) => { stop(event); setAt(event.currentTarget.getBoundingClientRect()) }}>More</button>
      {at && createPortal(
        <ul ref={menu} onClick={stop} style={{ position: 'fixed', top: at.bottom, left: at.left }}>
          {choices.map(([label, status]) => <li key={status}><button onClick={() => { onChoose(status); setAt(null) }}>{label}</button></li>)}
        </ul>,
        document.body,
      )}
    </>
  )
}
