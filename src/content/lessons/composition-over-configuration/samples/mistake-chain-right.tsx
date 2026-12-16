import { Dialog } from './dialogs'

export function DeleteDialog({ name, onDelete }: { name: string; onDelete: () => void }) {
  return (
    <Dialog title={`Delete ${name}?`}>
      <p>This cannot be undone.</p>
      <button onClick={onDelete}>Delete</button>
    </Dialog>
  )
}

export function ArchiveDialog({ name, onArchive }: { name: string; onArchive: () => void }) {
  return (
    <Dialog title={`Archive ${name}?`}>
      <p>You can bring it back at any time.</p>
      <button onClick={onArchive}>Archive</button>
    </Dialog>
  )
}
