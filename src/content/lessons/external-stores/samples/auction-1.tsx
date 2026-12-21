import { useEffect, useState } from 'react'
import { auction, lotIds, type Lot } from './auction'

function LotRow({ lot }: { lot: Lot }) {
  return <li>{lot.title}: {lot.price} euros</li>
}

export function AuctionPage() {
  const [lots, setLots] = useState(auction.get().lots)
  useEffect(() => auction.subscribe(() => setLots(auction.get().lots)), [])
  return <ul>{lotIds.map((id) => <LotRow key={id} lot={lots[id]!} />)}</ul>
}
