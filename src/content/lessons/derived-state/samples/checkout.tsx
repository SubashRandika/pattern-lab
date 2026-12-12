import type { Item } from './goods'
import { summaryOf } from './summary'

export function Checkout({ items }: { items: Item[] }) {
  const { count, total, shipping, toPay } = summaryOf(items)
  return <p>{count} items for {total}, shipping {shipping}, to pay: {toPay}</p>
}
