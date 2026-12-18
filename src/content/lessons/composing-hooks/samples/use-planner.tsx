import { useCallback } from 'react'
import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'
import { useShortcut } from './use-shortcut'

export function usePlanner(gardenId: string) {
  const { value: plants, set, undo, redo, canUndo, canRedo } = useHistory<string[]>([])
  useShortcut('z', undo)
  useShortcut('y', redo)
  const save = useCallback((value: string[]) => saveGarden(gardenId, value), [gardenId])
  const { status } = useAutosave(plants, save)

  const add = (seed: string) => set([...plants, seed])
  return { plants, add, undo, redo, canUndo, canRedo, status }
}

export function GardenPlanner({ gardenId }: { gardenId: string }) {
  const { plants, add, undo, redo, canUndo, canRedo, status } = usePlanner(gardenId)

  return (
    <section>
      {['Tomato', 'Basil', 'Carrot'].map((seed) => <button key={seed} onClick={() => add(seed)}>Add {seed}</button>)}
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={redo} disabled={!canRedo}>Redo</button>
      <p>In the bed: {plants.join(', ') || 'nothing yet'}</p>
      <p>{status === 'saved' ? 'All saved' : status === 'saving' ? 'Saving…' : 'Not saved yet'}</p>
    </section>
  )
}
