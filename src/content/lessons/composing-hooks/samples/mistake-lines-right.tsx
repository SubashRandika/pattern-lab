import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'
import { useShortcut } from './use-shortcut'

const save = (plants: string[]) => saveGarden('home', plants)

export function GardenPlanner() {
  const { value: plants, set, undo, redo } = useHistory<string[]>([])
  useShortcut('z', undo)
  useShortcut('y', redo)
  const { status } = useAutosave(plants, save)
  return <button onClick={() => set([...plants, 'Basil'])}>Add Basil ({plants.length} planted, {status})</button>
}
