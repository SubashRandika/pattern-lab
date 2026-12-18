import { useCallback } from 'react'
import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'
import { useShortcut } from './use-shortcut'

export function usePlanner(gardenId: string) {
  const { value: plants, set, undo, redo } = useHistory<string[]>([])
  useShortcut('z', undo)
  useShortcut('y', redo)
  const save = useCallback((value: string[]) => saveGarden(gardenId, value), [gardenId])
  const { status } = useAutosave(plants, save)

  return { plants, add: (seed: string) => set([...plants, seed]), undo, redo, status }
}

export function GardenPlanner() {
  const { plants, add, status } = usePlanner('home')
  return <button onClick={() => add('Basil')}>Add basil ({plants.length} planted, {status})</button>
}
