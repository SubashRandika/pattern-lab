import { useState, useSyncExternalStore } from 'react'
import { auction } from './auction'

export function LotPrice({ id }: { id: number }) {
  const [currency, setCurrency] = useState('euros')
  const price = useSyncExternalStore(
    (onChange) => auction.subscribe(onChange),
    () => auction.get().lots[id]!.price,
  )
  return <button onClick={() => setCurrency(currency === 'euros' ? 'EUR' : 'euros')}>{price} {currency}</button>
}
