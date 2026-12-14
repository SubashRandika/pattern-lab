import { useState } from 'react'

export function SearchPage() {
  const [results, setResults] = useState<string[]>([])

  function SearchBox() {
    const [text, setText] = useState('')
    return <input aria-label="Search" value={text} onChange={(e) => { setText(e.target.value); setResults([e.target.value]) }} />
  }

  return (
    <>
      <SearchBox />
      <p>{results.length} results</p>
    </>
  )
}
