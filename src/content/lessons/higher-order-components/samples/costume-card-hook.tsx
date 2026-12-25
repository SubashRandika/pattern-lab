import { use, useSyncExternalStore } from 'react'
import { CustomerContext, dayPrice, stockOf, watchStock } from './shop'

export function useStock(id: string) {
  return useSyncExternalStore(watchStock, () => stockOf(id))
}

export function CostumeCard({ id }: { id: string }) {
  const member = use(CustomerContext)
  const stock = useStock(id)
  const price = dayPrice(id)

  const perDay = member ? price - 2 : price
  return <p>{id}: €{perDay} a day, {stock.left} left</p>
}
