import { names } from './products'
import { rank } from './rank'

export type Request = { query: string }
export type Reply = { query: string; names: string[] }

self.onmessage = (event: MessageEvent<Request>) => {
  const { query } = event.data
  const reply: Reply = { query, names: rank(names, query) }
  self.postMessage(reply)
}
