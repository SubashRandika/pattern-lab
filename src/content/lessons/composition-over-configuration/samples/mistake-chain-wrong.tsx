import { Dialog } from './dialogs'

type DeleteDialogProps = { name: string; action?: string; warning?: string; onConfirm: () => void }

export function DeleteDialog({ name, action = 'Delete', warning = 'This cannot be undone.', onConfirm }: DeleteDialogProps) {
  return (
    <Dialog title={`${action} ${name}?`}>
      <p>{warning}</p>
      <button onClick={onConfirm}>{action}</button>
    </Dialog>
  )
}

export function ArchiveDialog({ name, onArchive }: { name: string; onArchive: () => void }) {
  return <DeleteDialog name={name} action="Archive" onConfirm={onArchive} />
}
