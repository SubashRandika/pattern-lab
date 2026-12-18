import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'

const save = (plants: string[]) => saveGarden('home', plants)

function useGardenSave(plants: string[]) {
  return useAutosave(plants, save).status
}

export function GardenPlanner() {
  const { value: plants, set } = useHistory<string[]>([])
  const status = useGardenSave(plants)
  return <button onClick={() => set([...plants, 'Basil'])}>Add Basil ({plants.length} planted, {status})</button>
}
