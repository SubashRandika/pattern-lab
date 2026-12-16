import { useState } from 'react'
import { Actions, Dialog } from './dialogs'

function TextBox({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <p><label>{label} <input value={value} onChange={(e) => onChange(e.target.value)} /></label></p>
}

export function RenameLiveDialog({ name, onRename, onClose }: { name: string; onRename: (name: string) => void; onClose: () => void }) {
  const [typed, setTyped] = useState('')
  const [next, setNext] = useState('')
  return (
    <Dialog title="Rename a live project">
      <p>Links to the old name will stop working. <a href="/help/names">Which links?</a></p>
      <TextBox label={`Type “${name}”`} value={typed} onChange={setTyped} />
      <TextBox label="New name" value={next} onChange={setNext} />
      <Actions onClose={onClose}><button disabled={typed !== name || next === ''} onClick={() => onRename(next)}>Rename</button></Actions>
    </Dialog>
  )
}
