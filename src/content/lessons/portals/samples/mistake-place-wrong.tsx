import { useState } from 'react'
import { createPortal } from 'react-dom'

/** A note about the room, above everything else. */
export function RoomNote({ room, note }: { room: string; note: string }) {
  const [open, setOpen] = useState(false)
  const [place] = useState(() => document.body.appendChild(document.createElement('div')))

  return (
    <>
      <button onClick={() => setOpen(!open)}>Note for room {room}</button>
      {open && createPortal(<p role="note">{note}</p>, place)}
    </>
  )
}
