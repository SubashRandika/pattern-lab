'use client'
import { useEffect, useRef, useState } from 'react'
import { countries } from './countries'

export function CountryPicker() {
  const worker = useRef<Worker>(null)
  const [query, setQuery] = useState('')
  const [found, setFound] = useState(countries)

  useEffect(() => {
    const filter = new Worker(new URL('./filter.worker.ts', import.meta.url))
    filter.onmessage = (event: MessageEvent<{ names: string[] }>) => setFound(event.data.names)
    worker.current = filter
    return () => filter.terminate()
  }, [])

  function search(text: string) {
    setQuery(text)
    worker.current?.postMessage({ query: text, items: countries })
  }

  return (
    <>
      <label>Country <input value={query} onChange={(event) => search(event.target.value)} /></label>
      <ul>{found.map((country) => <li key={country}>{country}</li>)}</ul>
    </>
  )
}
