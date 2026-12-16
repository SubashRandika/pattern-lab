import { useId, type ReactNode } from 'react'

function Dialog({ title, children }: { title: string; children: ReactNode }) {
  const id = useId()
  return <dialog open aria-labelledby={id}><h2 id={id}>{title}</h2>{children}</dialog>
}

export function LeaveDialog({ onLeave }: { onLeave: () => void }) {
  return (
    <Dialog title="Leave without saving?">
      <button onClick={onLeave}>Leave</button>
    </Dialog>
  )
}
