import { useState } from 'react'
import { ConfirmDialog } from './ready-ui'

export function AgeCheck({ onLeave }: { onLeave: () => void }) {
  const [asking, setAsking] = useState(true)
  return (
    <ConfirmDialog
      open={asking}
      title="Are you 18 or older?"
      yes="Yes, come in"
      onYes={() => setAsking(false)}
      no="No"
      onNo={onLeave}
    >
      We sell beer, so we have to ask.
    </ConfirmDialog>
  )
}
