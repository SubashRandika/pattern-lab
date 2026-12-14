import { createContext, use } from 'react'

export const BasketContext = createContext<string[]>([])

export function BasketBadge() {
  return <p>Basket: {use(BasketContext).length}</p>
}
