import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'

const save = (plants: string[]) => saveGarden('home', plants)

function usePlanner() {
  const { value: plants, set, undo } = useHistory<string[]>([])
  const { status } = useAutosave(plants, save)
  return { plants, add: (seed: string) => set([...plants, seed]), undo, status }
}

export function GardenPlanner() {
  const { plants, add, status } = usePlanner()
  return (
    <section>
      <button onClick={() => add('Basil')}>Add Basil</button>
      <button onClick={() => add('Carrot')}>Add Carrot</button>
      <p>{plants.join(', ') || 'Nothing yet'}: {status}</p>
    </section>
  )
}
