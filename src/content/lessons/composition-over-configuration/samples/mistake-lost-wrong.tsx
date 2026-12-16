import type { ComponentProps } from 'react'

function DangerButton({ children, onClick }: ComponentProps<'button'>) {
  return <button className="danger" onClick={onClick}>{children}</button>
}

export function DeleteProject({ isOwner, onDelete }: { isOwner: boolean; onDelete: () => void }) {
  return <DangerButton disabled={!isOwner} onClick={onDelete}>Delete project</DangerButton>
}
