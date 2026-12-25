import { createContext, use, type CSSProperties, type ReactNode } from 'react'
import { AlertDialog } from 'radix-ui'

/** Stands for any pre-styled library. A page sees only what is exported. */
type Settings = { accent: string; corners: 'round' | 'square' }
const LookContext = createContext<Settings>({ accent: '#2563eb', corners: 'round' })

export function Look({ children, ...settings }: Settings & { children: ReactNode }) {
  return <LookContext value={settings}>{children}</LookContext>
}

const css = `
  .rd-dialog { overflow: hidden; padding: 1.5rem; border-radius: var(--rd-corners); }
  .rd-buttons { display: flex; flex-direction: row; }
  .rd-yes { background: var(--rd-accent); }
`

export type ConfirmDialogProps = {
  open: boolean
  title: ReactNode
  children: ReactNode
  yes: string
  onYes: () => void
  no: string
  onNo: () => void
}

export function ConfirmDialog({ open, title, children, yes, onYes, no, onNo }: ConfirmDialogProps) {
  const { accent, corners } = use(LookContext)
  const look = { '--rd-accent': accent, '--rd-corners': corners === 'round' ? '12px' : '0px' } as CSSProperties
  return (
    <AlertDialog.Root open={open}>
      <AlertDialog.Portal>
        <style>{css}</style>
        <AlertDialog.Overlay className="rd-overlay" />
        <AlertDialog.Content className="rd-dialog" style={look}>
          <AlertDialog.Title className="rd-title">{title}</AlertDialog.Title>
          <AlertDialog.Description>{children}</AlertDialog.Description>
          <div className="rd-buttons">
            <AlertDialog.Action className="rd-yes" onClick={onYes}>{yes}</AlertDialog.Action>
            <AlertDialog.Cancel className="rd-no" onClick={onNo}>{no}</AlertDialog.Cancel>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
