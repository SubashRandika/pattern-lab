import { useState } from 'react'

type PanelProps = { open: boolean; onClose: () => void }

function PricePanel({ open, onClose }: PanelProps) {
  if (!open) return null
  return <p>€4 a day <button onClick={onClose}>Close</button></p>
}

export function LockerPrices() {
  const [shown, setShown] = useState(false)

  return (
    <>
      <button onClick={() => setShown(!shown)}>
        {shown ? 'Hide prices' : 'Show prices'}
      </button>
      <PricePanel open={shown} onClose={() => setShown(false)} />
    </>
  )
}
