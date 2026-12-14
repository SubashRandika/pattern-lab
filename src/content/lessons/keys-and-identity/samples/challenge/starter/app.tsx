import { Ranking } from './ranking'

const books = [
  { id: 'b1', title: 'Dune' },
  { id: 'b2', title: 'Emma' },
  { id: 'b3', title: 'Ulysses' },
]

export function App() {
  return <Ranking start={books} />
}
