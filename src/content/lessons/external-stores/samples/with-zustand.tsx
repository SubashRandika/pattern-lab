import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

type Lot = { title: string; price: number }
type Auction = { lots: Record<number, Lot>; bid: (id: number, price: number) => void }

export const useAuction = create<Auction>()((set) => ({
  lots: { 1: { title: 'Clock', price: 100 }, 2: { title: 'Globe', price: 100 } },
  bid: (id, price) => set(({ lots }) => ({ lots: { ...lots, [id]: { ...lots[id]!, price } } })),
}))

export function LotRow({ id }: { id: number }) {
  const lot = useAuction((state) => state.lots[id]!)
  const bid = useAuction((state) => state.bid)
  return <li>{lot.title}: {lot.price} <button type="button" onClick={() => bid(id, lot.price + 10)}>Bid for {lot.title}</button></li>
}

export function Titles() {
  const titles = useAuction(useShallow((state) => Object.values(state.lots).map((lot) => lot.title)))
  return <p>{titles.join(', ')}</p>
}
