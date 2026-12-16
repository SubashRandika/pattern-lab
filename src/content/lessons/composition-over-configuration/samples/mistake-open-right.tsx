import { useState } from 'react'
import { Actions, Dialog } from './dialogs'

function DeleteDialog({ name, onClose }: { name: string; onClose: () => void }) {
  const [typed, setTyped] = useState('')
  return (
    <Dialog title={`Delete ${name}?`}>
      <label>Type “{name}” <input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>
      <Actions onClose={onClose}><button disabled={typed !== name}>Delete</button></Actions>
    </Dialog>
  )
}

export function Project() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>Delete…</button>
      {open && <DeleteDialog name="Website" onClose={() => setOpen(false)} />}
    </>
  )
}
