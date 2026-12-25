import { useState } from 'react'
import { CrownCap } from './crown-cap'
import { ConfirmDialog, Look } from './ready-ui'

const overrule = `
  .rd-dialog { overflow: visible !important; padding-top: 4rem !important; }
  .rd-dialog .rd-buttons { flex-direction: column !important; }
`

export function AgeCheck({ onLeave }: { onLeave: () => void }) {
  const [asking, setAsking] = useState(true)
  return (
    <Look accent="#8a3b12" corners="square">
      <style>{overrule}</style>
      <ConfirmDialog
        open={asking}
        title={<><CrownCap /> Are you 18 or older?</>}
        yes="Yes, come in"
        onYes={() => setAsking(false)}
        no="No"
        onNo={onLeave}
      >
        We sell beer, so we have to ask.
      </ConfirmDialog>
    </Look>
  )
}
