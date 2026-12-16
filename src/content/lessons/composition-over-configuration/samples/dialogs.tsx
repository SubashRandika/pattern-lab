import { useState, type ReactNode } from 'react'

export function Dialog({ title, children }: { title: string; children: ReactNode }) {
  return (
    <dialog open aria-label={title}>
      <h2>{title}</h2>
      {children}
    </dialog>
  )
}

export function Actions({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  return <p><button onClick={onClose}>Cancel</button> {children}</p>
}

export function DeleteDialog({ name, onDelete, onClose }: { name: string; onDelete: () => void; onClose: () => void }) {
  const [typed, setTyped] = useState('')
  return (
    <Dialog title={`Delete ${name}?`}>
      <p>This cannot be undone.</p>
      <label>Type “{name}” <input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>
      <Actions onClose={onClose}><button disabled={typed !== name} onClick={onDelete}>Delete</button></Actions>
    </Dialog>
  )
}

export function RenameDialog({ name, onRename, onClose }: { name: string; onRename: (name: string) => void; onClose: () => void }) {
  const [next, setNext] = useState(name)
  return (
    <Dialog title={`Rename ${name}`}>
      <label>New name <input value={next} onChange={(e) => setNext(e.target.value)} /></label>
      <Actions onClose={onClose}><button disabled={next === ''} onClick={() => onRename(next)}>Rename</button></Actions>
    </Dialog>
  )
}

export function App() {
  const [name, setName] = useState('Website')
  const [open, setOpen] = useState<'delete' | 'rename' | null>(null)
  const close = () => setOpen(null)
  return (
    <>
      <h1>{name}</h1>
      <button onClick={() => setOpen('rename')}>Rename…</button>
      <button onClick={() => setOpen('delete')}>Delete…</button>
      {open === 'rename' && <RenameDialog name={name} onClose={close} onRename={(next) => { setName(next); close() }} />}
      {open === 'delete' && <DeleteDialog name={name} onClose={close} onDelete={() => { setName('(deleted)'); close() }} />}
    </>
  )
}
