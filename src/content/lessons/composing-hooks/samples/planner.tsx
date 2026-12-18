import { saveGarden } from './garden'
import { useAutosave } from './use-autosave'
import { useHistory } from './use-history'
import { useNow } from './use-now'
import { useShortcut } from './use-shortcut'

const seeds = ['Tomato', 'Basil', 'Carrot']
const save = (plants: string[]) => saveGarden('home', plants)

export function GardenPlanner() {
  const { value: plants, set, undo, redo, canUndo, canRedo } = useHistory<string[]>([])
  useShortcut('z', undo)
  useShortcut('y', redo)
  const { status, savedAt } = useAutosave(plants, save)
  const now = useNow(1000)
  const ago = savedAt ? `Saved ${Math.round((now - savedAt) / 1000)} s ago` : 'Not saved yet'

  return (
    <section>
      {seeds.map((seed) => <button key={seed} onClick={() => set([...plants, seed])}>Add {seed}</button>)}
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={redo} disabled={!canRedo}>Redo</button>
      <p>In the bed: {plants.join(', ') || 'nothing yet'}</p>
      <p>{status === 'saved' ? ago : status === 'saving' ? 'Saving…' : 'Not saved yet'}</p>
    </section>
  )
}
