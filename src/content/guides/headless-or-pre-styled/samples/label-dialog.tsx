import { AlertDialog } from 'radix-ui'
import { CrownCap } from './crown-cap'

type LabelDialogProps = {
  open: boolean
  title: string
  children: string
  yes: string
  onYes: () => void
  no: string
  onNo: () => void
}

/** The one dialog of the shop. Pages use this, and never the parts. */
export function LabelDialog(props: LabelDialogProps) {
  return (
    <AlertDialog.Root open={props.open}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="cellar" />
        <AlertDialog.Content className="label">
          <CrownCap />
          <AlertDialog.Title className="label-title">
            {props.title}
          </AlertDialog.Title>
          <AlertDialog.Description className="label-text">
            {props.children}
          </AlertDialog.Description>
          <AlertDialog.Action className="button full" onClick={props.onYes}>
            {props.yes}
          </AlertDialog.Action>
          <AlertDialog.Cancel className="button" onClick={props.onNo}>
            {props.no}
          </AlertDialog.Cancel>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
