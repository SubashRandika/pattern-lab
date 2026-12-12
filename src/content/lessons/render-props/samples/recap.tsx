import { useState, type ReactNode } from 'react'

type SearchProps = { items: string[]; children: (found: string[]) => ReactNode }

export function Search({ items, children }: SearchProps) {
  const [text, setText] = useState('')
  const found = items.filter((item) => item.toLowerCase().includes(text.toLowerCase()))
  return (
    <>
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      {children(found)}
    </>
  )
}

export function App() {
  const showResults = (found: string[]) => <p>{found.join(', ') || 'Nothing found'}</p>
  return <Search items={['Apple', 'Banana', 'Cherry']}>{showResults}</Search>
}
