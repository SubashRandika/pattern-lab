import { createContext } from 'react'

export type Id = { id: string }
export type Member = { member: boolean }
export type Price = { price: number }
/** The record of the storeroom. Its price is what a new costume costs. */
export type Stock = { left: number; price: number }

/** Whether the person who looks at the page is a member. */
export const CustomerContext = createContext(false)

const perDay: Record<string, number> = { Pirate: 12, Witch: 9 }
export const dayPrice = (id: string) => perDay[id]!

let stock: Record<string, Stock> = {
  Pirate: { left: 3, price: 180 },
  Witch: { left: 1, price: 140 },
}
const listeners = new Set<() => void>()

export const stockOf = (id: string) => stock[id]!

export function watchStock(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function changeLeft(id: string, by: number) {
  const { left, price } = stockOf(id)
  stock = { ...stock, [id]: { price, left: Math.max(0, left + by) } }
  for (const listener of listeners) listener()
}
