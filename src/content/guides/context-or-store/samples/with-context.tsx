import { createContext, use, useState, type ReactNode } from 'react'
import { format, type Currency } from './sheet'

const CurrencyContext = createContext<Currency>('EUR')

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('EUR')
  return (
    <CurrencyContext value={currency}>
      <button onClick={() => setCurrency(currency === 'EUR' ? 'GBP' : 'EUR')}>Change the currency</button>
      {children}
    </CurrencyContext>
  )
}

export function Amount({ amount }: { amount: number }) {
  const currency = use(CurrencyContext)
  return <span>{format(amount, currency)}</span>
}
