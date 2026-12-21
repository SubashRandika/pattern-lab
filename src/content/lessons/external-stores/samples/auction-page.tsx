import { useEffect, useState } from 'react'
import { auction, lotIds, openRoom } from './auction'
import { LotRow } from './lot-row'
import { useStore } from './use-store'

function Total() {
  const total = useStore(auction, (state) => Object.values(state.lots).reduce((sum, lot) => sum + lot.price, 0))
  return <p>All lots together: {total} euros</p>
}

function Favourite() {
  const lots = useStore(auction, (state) => state.lots)
  const [first] = Object.values(lots).toSorted((a, b) => b.bids - a.bids)
  return <p>Most bids: {first && first.bids > 0 ? first.title : 'none yet'}</p>
}

export function AuctionPage({ show = 12 }: { show?: number }) {
  const [open, setOpen] = useState(false)
  useEffect(() => (open ? openRoom() : undefined), [open])
  return (
    <div>
      <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>Bids from the room</button>
      <Total />
      <Favourite />
      <ul>{lotIds.slice(0, show).map((id) => <LotRow key={id} id={id} />)}</ul>
    </div>
  )
}
