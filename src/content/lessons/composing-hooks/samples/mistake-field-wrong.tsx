import { useState } from 'react'
import { useHistory } from './use-history'
import { useShortcut } from './use-shortcut'

export function GardenPlanner() {
  const { value: plants, set, undo } = useHistory<string[]>([])
  const [note, setNote] = useState('')
  useShortcut('z', undo)

  return (
    <section>
      <button onClick={() => set([...plants, 'Basil'])}>Add Basil</button>
      <label>Note for the bed <input value={note} onChange={(event) => setNote(event.target.value)} /></label>
      <p>In the bed: {plants.join(', ') || 'nothing yet'}</p>
    </section>
  )
}
