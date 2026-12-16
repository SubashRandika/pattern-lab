import type { ComponentProps } from 'react'

type NoticeProps = ComponentProps<'div'> & { onClose: () => void; isError?: boolean; onRetry?: () => void; onUndo?: () => void }

export function Notice({ onClose, isError, onRetry, onUndo, children, ...rest }: NoticeProps) {
  const undo = () => { onUndo?.(); onClose() }
  return (
    <div role={isError ? 'alert' : 'status'} {...rest}>
      {children}
      {onRetry && <button onClick={onRetry}>Try again</button>}
      {onUndo && <button onClick={undo}>Undo</button>}
      <button onClick={onClose}>Close</button>
    </div>
  )
}

export const ErrorNotice = (props: NoticeProps) => <Notice isError {...props} />
export const UndoNotice = (props: NoticeProps) => <Notice {...props} />
