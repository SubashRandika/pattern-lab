'use client'
import { Dialog } from 'radix-ui'

export function DeleteProject({ onDelete }: { onDelete: () => void }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Delete project</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content>
          <Dialog.Title>Delete this project?</Dialog.Title>
          <Dialog.Description>You cannot undo this.</Dialog.Description>
          <Dialog.Close>Keep it</Dialog.Close>
          <button type="button" onClick={onDelete}>Delete</button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
