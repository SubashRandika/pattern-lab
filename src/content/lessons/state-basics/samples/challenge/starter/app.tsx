import { Basket } from './basket'

const usual = [{ name: 'Popcorn', count: 1 }, { name: 'Water', count: 0 }]

export function App() {
  return <Basket start={usual} />
}
