export type FilterRequest = { query: string; items: string[] }

self.onmessage = (event: MessageEvent<FilterRequest>) => {
  const { query, items } = event.data
  const text = query.toLowerCase()
  self.postMessage({ query, names: items.filter((item) => item.toLowerCase().includes(text)) })
}
