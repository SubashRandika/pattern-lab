import { useHistory } from './use-history'
import { useShortcut } from './use-shortcut'

const seeds = ['Tomato', 'Basil', 'Carrot']

export function GardenPlanner() {
  const { value: plants, set, undo, redo, canUndo, canRedo } = useHistory<string[]>([])
  useShortcut('z', undo)
  useShortcut('y', redo)

  return (
    <section>
      {seeds.map((seed) => <button key={seed} onClick={() => set([...plants, seed])}>Add {seed}</button>)}
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={redo} disabled={!canRedo}>Redo</button>
      <p>In the bed: {plants.join(', ') || 'nothing yet'}</p>
    </section>
  )
}
