import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'
import { useShortcut } from './use-shortcut'

const save = (plants: string[]) => saveGarden('home', plants)

const usePlants = () => useHistory<string[]>([])
const useUndoKey = (undo: () => void) => useShortcut('z', undo)
const useRedoKey = (redo: () => void) => useShortcut('y', redo)
const useSaveStatus = (plants: string[]) => useAutosave(plants, save).status

export function GardenPlanner() {
  const { value: plants, set, undo, redo } = usePlants()
  useUndoKey(undo)
  useRedoKey(redo)
  const status = useSaveStatus(plants)
  return <button onClick={() => set([...plants, 'Basil'])}>Add Basil ({plants.length} planted, {status})</button>
}
