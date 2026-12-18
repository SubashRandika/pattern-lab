import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'
import { useNow } from './use-now'

const save = (plants: string[]) => saveGarden('home', plants)

function Bed({ name, plants }: { name: string; plants: string[] }) {
  return <li>{name}: {plants.join(', ') || 'empty'}</li>
}

export function GardenPlanner() {
  const { value: plants, set } = useHistory<string[]>([])
  const { savedAt } = useAutosave(plants, save)
  const now = useNow(1000)

  return (
    <section>
      <ul>{['North', 'South', 'Herbs'].map((name) => <Bed key={name} name={name} plants={plants} />)}</ul>
      <button onClick={() => set([...plants, 'Basil'])}>Add Basil</button>
      <p>{savedAt ? `Saved ${Math.round((now - savedAt) / 1000)} s ago` : 'Not saved yet'}</p>
    </section>
  )
}
