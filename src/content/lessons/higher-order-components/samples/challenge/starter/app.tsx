import { useState } from 'react'
import { ShopContext, useStock, withStock, type Shop, type Stock } from './stock'

const records: Record<string, Stock> = { Pirate: { left: 3, price: 180 }, Witch: { left: 1, price: 140 } }
const shop: Shop = {
  watch(id, tell) {
    tell(records[id]!)
    return () => {}
  },
}

/** An old part. Its page gives the price for a day. */
function Card({ id, price, left }: { id: string; price: number; left: number }) {
  return <p>Old part: {id}, €{price} a day, {left} left</p>
}
const CardWithStock = withStock<{ id: string; price: number }>(Card)

/** A new part. */
function Shelf({ id }: { id: string }) {
  return <p>New part: {id}, {useStock(id)} left</p>
}

export function App() {
  const [id, setId] = useState('Pirate')
  return (
    <ShopContext value={shop}>
      <button onClick={() => setId('Pirate')}>Pirate</button>
      <button onClick={() => setId('Witch')}>Witch</button>
      <CardWithStock id={id} price={12} />
      <Shelf id={id} />
    </ShopContext>
  )
}
