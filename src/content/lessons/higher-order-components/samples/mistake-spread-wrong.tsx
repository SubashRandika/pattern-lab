import type { ComponentType } from 'react'
import { useStock } from './costume-card-hook'
import type { Id, Stock } from './shop'

export function withStock<P extends Id>(Inner: ComponentType<P & Stock>) {
  return function WithStock(props: P) {
    return <Inner {...props} {...useStock(props.id)} />
  }
}

function Tag({ price, left }: Stock) {
  return <p>€{price} a day, {left} left</p>
}

export const PriceTag = withStock<Id & { price: number }>(Tag)
