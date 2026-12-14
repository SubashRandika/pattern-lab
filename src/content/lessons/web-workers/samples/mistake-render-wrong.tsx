'use client'
import { useState } from 'react'
import type { Reply } from './search.worker'

export function ProductSearch() {
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<string[]>([])
  const worker = new Worker(new URL('./search.worker.ts', import.meta.url))
  worker.onmessage = (event: MessageEvent<Reply>) => setFound(event.data.names)

  function search(text: string) {
    setQuery(text)
    worker.postMessage({ query: text })
  }

  return (
    <>
      <label>Search products <input value={query} onChange={(event) => search(event.target.value)} /></label>
      <ul>{found.map((name) => <li key={name}>{name}</li>)}</ul>
    </>
  )
}
