import { useState } from 'react'

type DialogProps = { onClose: () => void } & (
  | { kind: 'delete'; name: string; onDelete: () => void }
  | { kind: 'rename'; name: string; onRename: (name: string) => void }
)

export function Dialog(props: DialogProps) {
  const [typed, setTyped] = useState('')
  const { kind, name, onClose } = props
  const title = kind === 'delete' ? `Delete ${name}?` : `Rename ${name}`
  return (
    <dialog open aria-label={title}>
      <h2>{title}</h2>
      <label>{kind === 'delete' ? `Type “${name}”` : 'New name'} <input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>
      <button onClick={onClose}>Cancel</button>
      {kind === 'delete'
        ? <button disabled={typed !== name} onClick={props.onDelete}>Delete</button>
        : <button disabled={typed === ''} onClick={() => props.onRename(typed)}>Rename</button>}
    </dialog>
  )
}
