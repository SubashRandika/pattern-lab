'use client'
import { useEffect, useRef, useState } from 'react'
import type { Reply, Request } from './search.worker'

export function ProductSearch() {
  const worker = useRef<Worker>(null)
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<Reply>({ query: '', names: [] })
  const pending = result.query !== query

  useEffect(() => {
    const searcher = new Worker(new URL('./search.worker.ts', import.meta.url))
    searcher.onmessage = (event: MessageEvent<Reply>) => setResult(event.data)
    worker.current = searcher
    return () => searcher.terminate()
  }, [])

  function search(text: string) {
    setQuery(text)
    const request: Request = { query: text }
    worker.current?.postMessage(request)
  }

  const count = result.names.length
  return (
    <>
      <label>Search products <input value={query} onChange={(event) => search(event.target.value)} /></label>
      <p role="status">{pending ? 'Searching…' : query && (count ? `${count} best matches` : 'No products match')}</p>
      <ul aria-busy={pending} style={{ opacity: pending ? 0.5 : 1 }}>
        {result.names.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </>
  )
}
