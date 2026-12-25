import { useSyncExternalStore, type ComponentType } from 'react'
import { stockOf, watchStock, type Id, type Stock } from './shop'

type WithStockProp = { stock: Stock }

export function withStock<P extends Id>(
  Inner: ComponentType<P & WithStockProp>,
) {
  function WithStock(props: P) {
    const stock = useSyncExternalStore(watchStock, () => stockOf(props.id))
    return <Inner {...props} stock={stock} />
  }
  WithStock.displayName = `withStock(${Inner.displayName ?? Inner.name})`
  return WithStock
}

function Shelf({ id, stock }: Id & WithStockProp) {
  return <p>{id}: {stock.left} on the shelf, €{stock.price} if lost</p>
}

export const StockShelf = withStock<Id>(Shelf)
