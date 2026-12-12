import type { ReactNode } from 'react'

type ConfirmProps = { title: string; children: ReactNode; onConfirm: () => void; onCancel: () => void }

export function Confirm({ title, children, onConfirm, onCancel }: ConfirmProps) {
  return (
    <div role="dialog" aria-label={title}>
      <h2>{title}</h2>
      {children}
      <button onClick={onCancel}>Cancel</button>
      <button onClick={onConfirm}>Confirm</button>
    </div>
  )
}
