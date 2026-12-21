import { useEffect, useState } from 'react'
import { auction, lotIds } from './auction'

function usePrice(id: number) {
  const [price, setPrice] = useState(auction.get().lots[id]!.price)
  useEffect(() => auction.subscribe(() => setPrice(auction.get().lots[id]!.price)), [id])
  return price
}

function LotRow({ id }: { id: number }) {
  return <li>Lot {id}: {usePrice(id)} euros</li>
}

export function AuctionPage() {
  return <ul>{lotIds.map((id) => <LotRow key={id} id={id} />)}</ul>
}
