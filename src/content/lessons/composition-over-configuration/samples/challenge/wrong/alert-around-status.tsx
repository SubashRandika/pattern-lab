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

export function ErrorNotice({ onRetry, children, ...rest }: NoticeProps & { onRetry: () => void }) {
  return (
    <div role="alert">
      <Notice {...rest}>
        {children}
        <button onClick={onRetry}>Try again</button>
      </Notice>
    </div>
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
