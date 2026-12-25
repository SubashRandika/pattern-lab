import { useState } from 'react'
import { AlertDialog } from 'radix-ui'
import { CrownCap } from './crown-cap'

export function AgeCheck({ onLeave }: { onLeave: () => void }) {
  const [asking, setAsking] = useState(true)
  return (
    <AlertDialog.Root open={asking}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="cellar" />
        <AlertDialog.Content className="label">
          <CrownCap />
          <AlertDialog.Title className="label-title">
            Are you 18 or older?
          </AlertDialog.Title>
          <AlertDialog.Description className="label-text">
            We sell beer, so we have to ask.
          </AlertDialog.Description>
          <AlertDialog.Action
            className="button full"
            onClick={() => setAsking(false)}
          >
            Yes, come in
          </AlertDialog.Action>
          <AlertDialog.Cancel className="button" onClick={onLeave}>
            No
          </AlertDialog.Cancel>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
