export type Product = { id: number; name: string; price: number }

const words = ['Lamp', 'Chair', 'Desk', 'Shelf', 'Rug', 'Mirror', 'Clock', 'Vase']

/** A shop with many products. */
export function makeProducts(count: number): Product[] {
  return Array.from({ length: count }, (_, i) => ({ id: i, name: `${words[i % words.length]} ${i}`, price: (i * 37) % 500 }))
}

/** Sorts by price. With 20,000 products, this takes a noticeable moment. */
export function byPrice(products: Product[]): Product[] {
  return [...products].sort((a, b) => a.price - b.price || a.name.localeCompare(b.name))
}
