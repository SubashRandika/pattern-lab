import { useState } from 'react'
import { ids } from './sheet'
import { Amount, CurrencyProvider } from './with-context'
import { setAmount, useAmount } from './with-store'

function Cell({ id }: { id: string }) {
  const amount = useAmount(id)
  const [editing, setEditing] = useState(false)
  if (!editing) return <button onClick={() => setEditing(true)}>{id} <Amount amount={amount} /></button>
  return <input aria-label={id} type="number" value={amount} onChange={(event) => setAmount(id, event.target.valueAsNumber || 0)} onBlur={() => setEditing(false)} />
}

export function Sheet() {
  return <CurrencyProvider>{ids.map((id) => <Cell key={id} id={id} />)}</CurrencyProvider>
}
