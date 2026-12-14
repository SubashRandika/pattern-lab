import { Shop, type Product } from './shop'

const products: Product[] = [
  { id: 1, name: 'Tea', price: 4 },
  { id: 2, name: 'Coffee', price: 6 },
  { id: 3, name: 'Cocoa', price: 5 },
  { id: 4, name: 'Mugs', price: 12 },
]

export function App() {
  return <Shop user={{ name: 'Ada' }} products={products} />
}
