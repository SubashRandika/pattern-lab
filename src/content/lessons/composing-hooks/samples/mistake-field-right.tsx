import { useEffect, useEffectEvent, useState } from 'react'
import { useHistory } from './use-history'

function useShortcut(key: string, action: () => void) {
  const onKey = useEffectEvent(() => action())
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return
      if ((event.ctrlKey || event.metaKey) && event.key === key) {
        event.preventDefault()
        onKey()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key])
}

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
