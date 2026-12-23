import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function GuestNotes({ notes, onRead }: { notes: string; onRead: () => void }) {
  const [open, setOpen] = useState(false)
  const row = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function outside(event: PointerEvent) {
      if (!row.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  return (
    <div ref={row}>
      <button onClick={() => setOpen(true)}>Guest notes</button>
      {open && createPortal(<p>{notes} <button onClick={() => { onRead(); setOpen(false) }}>Mark as read</button></p>, document.body)}
    </div>
  )
}
