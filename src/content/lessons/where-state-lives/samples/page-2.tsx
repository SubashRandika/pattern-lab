import { useState } from 'react'
import { describe, recipes } from './recipe-data'

function List() {
  const [chosen, setChosen] = useState('Soup')
  return recipes.map((r) => (
    <button key={r.name} aria-pressed={r.name === chosen} onClick={() => setChosen(r.name)}>{r.name}</button>
  ))
}

function Details() {
  const [chosen, setChosen] = useState('Soup')
  const next = recipes[(recipes.findIndex((r) => r.name === chosen) + 1) % recipes.length]!
  return <><p>{describe(chosen)}</p><button onClick={() => setChosen(next.name)}>Next recipe</button></>
}

export const Page = () => <><List /><Details /></>
