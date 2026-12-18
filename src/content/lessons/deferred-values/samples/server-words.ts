import { entriesFor, words, type Word } from './words'

const promises = new Map<string, Promise<Word[]>>()

/** The dictionary’s server, with one promise kept for each query. A lookup takes 0.3 seconds. */
export function lookUp(query: string): Promise<Word[]> {
  if (!promises.has(query)) promises.set(query, new Promise((resolve) => setTimeout(() => resolve(entriesFor(words, query)), 300)))
  return promises.get(query)!
}

/** Empties the cache, as a new visit would. */
export const forget = () => promises.clear()
