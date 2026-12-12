import { useState } from 'react'

type Portions = 1 | 2 | 4
type PickerProps = { portions: Portions; onChange: (portions: Portions) => void }

const choices: Portions[] = [1, 2, 4]

const Picker = ({ portions, onChange }: PickerProps) =>
  choices.map((n) => <button key={n} aria-pressed={n === portions} onClick={() => onChange(n)}>For {n}</button>)

const Flour = ({ portions }: Pick<PickerProps, 'portions'>) => <p>Flour: {portions * 100} g</p>

export function Dough() {
  const [portions, setPortions] = useState<Portions>(2)
  return <><Picker portions={portions} onChange={setPortions} /><Flour portions={portions} /></>
}
