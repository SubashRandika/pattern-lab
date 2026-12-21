import { auction } from './auction'

export function placeBid(id: number, price: number) {
  auction.set(({ lots }) => ({ lots: { ...lots, [id]: { ...lots[id]!, price } } }))
}
