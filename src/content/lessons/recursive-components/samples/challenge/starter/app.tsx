import { Categories, type Category } from './categories'

// products counts only what is directly in a category, not what is further down.
const shop: Category[] = [
  { id: 'clothes', name: 'Clothes', products: 2, children: [
    { id: 'shoes', name: 'Shoes', products: 3, children: [
      { id: 'boots', name: 'Boots', products: 4, children: [{ id: 'winter', name: 'Winter', products: 5 }] },
    ] },
    { id: 'clothes-sale', name: 'Sale', products: 6, children: [{ id: 'coats', name: 'Coats', products: 1 }] },
  ] },
  { id: 'home', name: 'Home', products: 0, children: [
    { id: 'home-sale', name: 'Sale', products: 7, children: [{ id: 'lamps', name: 'Lamps', products: 8 }] },
    { id: 'garden', name: 'Garden', products: 9, children: [] },
  ] },
  { id: 'gifts', name: 'Gifts', products: 10 },
]

export function App() {
  return <Categories categories={shop} />
}
