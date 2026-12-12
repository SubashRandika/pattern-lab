import { useState } from 'react'

const List = ({ chosen, onChoose }: { chosen: string; onChoose: (name: string) => void }) =>
  ['Soup', 'Bread'].map((name) => (
    <button key={name} aria-pressed={name === chosen} onClick={() => onChoose(name)}>{name}</button>
  ))

const Details = ({ chosen }: { chosen: string }) => <p>{chosen || 'Choose a recipe'}</p>

export function Page() {
  const [chosen, setChosen] = useState('')
  return (
    <>
      <List chosen={chosen} onChoose={setChosen} />
      <Details chosen={chosen} />
    </>
  )
}
