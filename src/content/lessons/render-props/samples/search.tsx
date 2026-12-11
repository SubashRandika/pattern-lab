import { useState, type ReactNode } from 'react'

type SearchProps = { items: string[]; children: (found: string[]) => ReactNode }

export function Search({ items, children }: SearchProps) {
  const [text, setText] = useState('')
  const found = items.filter((item) => item.toLowerCase().includes(text.toLowerCase()))
  return (
    <div>
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      {children(found)}
    </div>
  )
}

function Results({ items }: { items: string[] }) {
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

const fruit = ['Apple', 'Banana', 'Cherry']

export function App() {
  const showResults = (found: string[]) => <Results items={found} />
  return <Search items={fruit}>{showResults}</Search>
}
