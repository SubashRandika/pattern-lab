import { auction } from './auction'

export function placeBid(id: number, price: number) {
  auction.set((state) => {
    state.lots[id]!.price = price
    return state
  })
}
