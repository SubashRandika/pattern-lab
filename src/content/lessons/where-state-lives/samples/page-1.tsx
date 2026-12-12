import { useState } from 'react'
import { describe, recipes } from './recipe-data'

function List() {
  const [chosen, setChosen] = useState('')
  return recipes.map((r) => (
    <button key={r.name} aria-pressed={r.name === chosen} onClick={() => setChosen(r.name)}>{r.name}</button>
  ))
}

const Details = () => <p>{describe('')}</p>

export const Page = () => <><List /><Details /></>
