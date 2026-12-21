import { createStore, useStore } from './store'

type Lot = { title: string; price: number }
const auction = createStore<Record<number, Lot>>({
  1: { title: 'Clock', price: 100 },
  2: { title: 'Globe', price: 100 },
  3: { title: 'Violin', price: 100 },
})

const bid = (id: number) => auction.set((lots) => ({ ...lots, [id]: { ...lots[id]!, price: lots[id]!.price + 10 } }))

function LotRow({ id }: { id: number }) {
  const lot = useStore(auction, (lots) => lots[id]!)
  console.log(`Row ${id} runs`)
  return <li>{lot.title}: {lot.price} euros <button onClick={() => bid(id)}>Bid for {lot.title}</button></li>
}

export function App() {
  return <ul>{[1, 2, 3].map((id) => <LotRow key={id} id={id} />)}</ul>
}
