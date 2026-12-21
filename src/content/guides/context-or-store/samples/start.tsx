import { createContext, use, useState, type ReactNode } from 'react'
import { format, type Currency, ids } from './sheet'

type Sheet = { currency: Currency; amounts: Record<string, number>; setCurrency: (next: Currency) => void; setAmount: (id: string, amount: number) => void }
const SheetContext = createContext<Sheet | null>(null)

export function SheetProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('EUR')
  const [amounts, setAmounts] = useState<Record<string, number>>({})
  const setAmount = (id: string, amount: number) => setAmounts({ ...amounts, [id]: amount })
  return <SheetContext value={{ currency, amounts, setCurrency, setAmount }}>{children}</SheetContext>
}

function Cell({ id }: { id: string }) {
  const { currency, amounts, setAmount } = use(SheetContext)!
  return <button onClick={() => setAmount(id, (amounts[id] ?? 0) + 1)}>{id} {format(amounts[id] ?? 0, currency)}</button>
}

export function Sheet() {
  return <SheetProvider>{ids.map((id) => <Cell key={id} id={id} />)}</SheetProvider>
}
