import type { ComponentProps } from 'react'

function DangerButton(props: ComponentProps<'button'>) {
  return <button {...props} className="danger" />
}

export function DeleteProject({ isOwner, onDelete }: { isOwner: boolean; onDelete: () => void }) {
  return <DangerButton disabled={!isOwner} onClick={onDelete}>Delete project</DangerButton>
}
