import { createStore } from './create-store'

export type Lot = { id: number; title: string; price: number; bids: number }
export type Auction = { lots: Record<number, Lot> }

const things = ['Clock', 'Globe', 'Violin', 'Lamp', 'Mirror', 'Camera', 'Chair', 'Kite']
export const lotIds = Array.from({ length: 200 }, (_, i) => i + 1)

export const auction = createStore<Auction>({
  lots: Object.fromEntries(lotIds.map((id) => [id, { id, title: `${things[id % things.length]} ${id}`, price: 100, bids: 0 }])),
})

/** A bid from anywhere: the room, the phone or this page. Only the lot that changes becomes a new object. */
export function placeBid(id: number, price: number) {
  auction.set((state) => {
    const lot = state.lots[id]
    if (!lot || price <= lot.price) return state
    return { lots: { ...state.lots, [id]: { ...lot, price, bids: lot.bids + 1 } } }
  })
}

/** Pretends to be a live connection. It knows nothing about React. */
export function openRoom(every = 400) {
  let turn = 0
  const timer = setInterval(() => {
    const id = lotIds[(turn++ * 7) % 12]!
    placeBid(id, auction.get().lots[id]!.price + 10)
  }, every)
  return () => clearInterval(timer)
}
