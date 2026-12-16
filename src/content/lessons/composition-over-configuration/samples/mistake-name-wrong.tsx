import type { ReactNode } from 'react'

function Dialog({ children }: { children: ReactNode }) {
  return <dialog open>{children}</dialog>
}

export function LeaveDialog({ onLeave }: { onLeave: () => void }) {
  return (
    <Dialog>
      <h2>Leave without saving?</h2>
      <button onClick={onLeave}>Leave</button>
    </Dialog>
  )
}
