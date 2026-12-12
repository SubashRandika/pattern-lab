import { useState } from 'react'

const recipes = [{ name: 'Soup', minutes: 30 }, { name: 'Bread', minutes: 90 }, { name: 'Salad', minutes: 10 }]

function List({ chosen, onChoose }: { chosen: string; onChoose: (name: string) => void }) {
  const [text, setText] = useState('')
  const found = recipes.filter((r) => r.name.toLowerCase().includes(text.toLowerCase()))
  return (
    <>
      <input aria-label="Search recipes" value={text} onChange={(event) => setText(event.target.value)} />
      {found.map(({ name }) => <button key={name} aria-pressed={name === chosen} onClick={() => onChoose(name)}>{name}</button>)}
    </>
  )
}

function Details({ chosen }: { chosen: string }) {
  const recipe = recipes.find((r) => r.name === chosen)
  return <p>{recipe ? `${recipe.name} takes ${recipe.minutes} minutes` : 'Choose a recipe'}</p>
}

export function Page() {
  const [chosen, setChosen] = useState('')
  return (
    <>
      <List chosen={chosen} onChoose={setChosen} />
      <Details chosen={chosen} />
    </>
  )
}
