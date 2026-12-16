import type { ReactNode } from 'react'

export function Dialog({ title, children }: { title: string; children: ReactNode }) {
  return (
    <dialog open aria-label={title}>
      <h2>{title}</h2>
      {children}
    </dialog>
  )
}

export function DeleteDialog({ name, onDelete }: { name: string; onDelete: () => void }) {
  return (
    <Dialog title={`Delete ${name}?`}>
      <p>This cannot be undone.</p>
      <button onClick={onDelete}>Delete</button>
    </Dialog>
  )
}
