import { useId } from 'react'

/** The browser's top layer: no portal, nothing cuts it off, and Escape closes it. */
export function RoomNotes({ room, notes }: { room: string; notes: string }) {
  const id = useId()
  return (
    <>
      <button popoverTarget={id}>Notes for room {room}</button>
      <div id={id} popover="auto">{notes}</div>
    </>
  )
}
