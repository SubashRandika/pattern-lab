import type { ComponentType } from 'react'
import { useStock } from './costume-card-hook'
import type { Id, Stock } from './shop'

export function withStock<P extends Id>(
  Inner: ComponentType<P & { stock: Stock }>,
) {
  return function WithStock(props: P) {
    return <Inner {...props} stock={useStock(props.id)} />
  }
}

function Tag({ price, stock }: { price: number; stock: Stock }) {
  return <p>€{price} a day, {stock.left} left</p>
}

export const PriceTag = withStock<Id & { price: number }>(Tag)
