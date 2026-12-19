export type Book = { id: string; title: string; author: string; price: string }
export type Review = { id: number; by: string; text: string }

const books: Record<string, Book> = {
  'lighthouse-keeper': { id: 'lighthouse-keeper', title: 'The Lighthouse Keeper', author: 'Mara Quinn', price: '£9.99' },
}
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Asks the server at every call. */
export async function fetchBook(id: string): Promise<Book> {
  await wait(400)
  const book = books[id]
  if (!book) throw new Error(`There is no book called ${id}`)
  return book
}

// The shop’s data module keeps one promise for each piece of data, so that `use` gets the same one at every render.
const promises = new Map<string, Promise<unknown>>()
function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  if (!promises.has(key)) promises.set(key, load())
  return promises.get(key) as Promise<T>
}

export const getBook = (id: string) => once(`book:${id}`, () => fetchBook(id))
export const getStock = (id: string) => once(`stock:${id}`, () => wait(400).then(() => 3))
export const getReviews = (id: string) => once(`reviews:${id}`, () => wait(1500).then((): Review[] => [{ id: 1, by: 'Ines', text: 'Read it in one sitting.' }]))

let inBasket = 0

/** Adds the book to the basket on the server, and answers with how many are in it. */
export async function addToBasket(id: string): Promise<number> {
  await wait(600)
  if (!books[id]) throw new Error(`There is no book called ${id}`)
  return ++inBasket
}
