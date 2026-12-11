import { createContext, useContext, type ReactNode } from 'react'

const PriceContext = createContext({ amount: 0, currency: '' })

export function Price({ amount, currency, children }: { amount: number; currency: string; children: ReactNode }) {
  return <PriceContext value={{ amount, currency }}>{children}</PriceContext>
}
export const Amount = () => <span>{useContext(PriceContext).amount.toFixed(2)}</span>
export const Currency = () => <span>{useContext(PriceContext).currency}</span>

export const total = <Price amount={20} currency="USD"><Amount /> <Currency /></Price>
