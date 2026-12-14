'use client'
import { useEffect, useRef, useState } from 'react'
import { names } from './products'

export function ProductSearch() {
  const worker = useRef<Worker>(null)
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<string[]>([])

  useEffect(() => {
    const searcher = new Worker(new URL('./filter.worker.ts', import.meta.url))
    searcher.onmessage = (event: MessageEvent<{ names: string[] }>) => setFound(event.data.names.slice(0, 20))
    worker.current = searcher
    return () => searcher.terminate()
  }, [])

  function search(text: string) {
    setQuery(text)
    worker.current?.postMessage({ query: text, items: names })
  }

  return (
    <>
      <label>Search products <input value={query} onChange={(event) => search(event.target.value)} /></label>
      <ul>{found.map((name) => <li key={name}>{name}</li>)}</ul>
    </>
  )
}
