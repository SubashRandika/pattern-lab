import { useState } from 'react'

function Field({ text, change }: { text: string; change: (text: string) => void }) {
  return <input aria-label="Search" value={text} onChange={(event) => change(event.target.value)} />
}

function Results({ text }: { text: string }) {
  const found = ['Apple', 'Banana', 'Cherry'].filter((fruit) => fruit.toLowerCase().includes(text))
  return <ul>{found.map((fruit) => <li key={fruit}>{fruit}</li>)}</ul>
}

function Help() {
  return <p>Type a part of a name.</p>
}

export function Search() {
  const [text, setText] = useState('')
  return (
    <>
      <Field text={text} change={setText} />
      <Results text={text} />
      <Help />
    </>
  )
}

export function App() {
  return <Search />
}
