import type { Id, Member, Price } from './shop'
import { withCustomer, withPrice, withStock } from './wrappers'

type CardProps = Id & Member & Price & { left: number }

function Card({ id, member, price, left }: CardProps) {
  const perDay = member ? price - 2 : price
  return <p>{id}: €{perDay} a day, {left} left</p>
}

export const CostumeCard = withCustomer<Id>(
  withStock<Id & Member>(
    withPrice<Id & Member & { left: number }>(Card),
  ),
)
