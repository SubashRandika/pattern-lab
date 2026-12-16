import type { ReactNode } from 'react'

type NoticeProps = { text?: ReactNode; isError?: boolean; onRetry?: () => void; onUndo?: () => void; onClose: () => void }

export function Notice({ text, isError, onRetry, onUndo, onClose }: NoticeProps) {
  return (
    <div role={isError ? 'alert' : 'status'}>
      <p>{text}</p>
      {onRetry && <button onClick={onRetry}>Try again</button>}
      {onUndo && <button onClick={onUndo}>Undo</button>}
      <button onClick={onClose}>Close</button>
    </div>
  )
}

// Let these say what is special about each kind, and Notice only what all of them share.
export function ErrorNotice(props: NoticeProps) {
  return <Notice isError {...props} />
}

export function UndoNotice(props: NoticeProps) {
  return <Notice {...props} />
}
