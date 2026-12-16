import type { ComponentProps } from 'react'

type NoticeProps = ComponentProps<'div'> & { onClose: () => void }

export function Notice({ onClose, children, ...rest }: NoticeProps) {
  return (
    <div role="status" {...rest}>
      {children}
      <button onClick={onClose}>Close</button>
    </div>
  )
}

export function ErrorNotice({ onRetry, children, onClose }: NoticeProps & { onRetry: () => void }) {
  return (
    <Notice role="alert" onClose={onClose}>
      {children}
      <button onClick={onRetry}>Try again</button>
    </Notice>
  )
}

export function UndoNotice({ onUndo, children, ...rest }: NoticeProps & { onUndo: () => void }) {
  const undo = () => {
    onUndo()
    rest.onClose()
  }
  return (
    <Notice {...rest}>
      {children}
      <button onClick={undo}>Undo</button>
    </Notice>
  )
}
