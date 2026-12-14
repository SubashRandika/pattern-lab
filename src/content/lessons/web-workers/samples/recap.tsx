'use client'
import { useEffect, useRef, useState } from 'react'
import type { Reply } from './search.worker'

export function ProductSearch() {
  const worker = useRef<Worker>(null)
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<Reply>({ query: '', names: [] })

  useEffect(() => {
    const searcher = new Worker(new URL('./search.worker.ts', import.meta.url))
    searcher.onmessage = (event: MessageEvent<Reply>) => setResult(event.data)
    worker.current = searcher
    return () => searcher.terminate()
  }, [])

  const search = (text: string) => { setQuery(text); worker.current?.postMessage({ query: text }) }
  return (
    <>
      <input aria-label="Search products" value={query} onChange={(event) => search(event.target.value)} />
      <ul aria-busy={result.query !== query}>{result.names.map((name) => <li key={name}>{name}</li>)}</ul>
    </>
  )
}
