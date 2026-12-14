'use client'
import { useEffect, useRef, useState } from 'react'
import type { Reply } from './search.worker'

const inStock = (name: string) => !name.startsWith('Black')

export function ProductSearch() {
  const worker = useRef<Worker>(null)
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<string[]>([])

  useEffect(() => {
    const searcher = new Worker(new URL('./search.worker.ts', import.meta.url))
    searcher.onmessage = (event: MessageEvent<Reply>) => setFound(event.data.names)
    worker.current = searcher
    return () => searcher.terminate()
  }, [])

  function search(text: string) {
    setQuery(text)
    worker.current?.postMessage({ query: text, keep: inStock })
  }

  return (
    <>
      <label>Search products <input value={query} onChange={(event) => search(event.target.value)} /></label>
      <ul>{found.map((name) => <li key={name}>{name}</li>)}</ul>
    </>
  )
}
