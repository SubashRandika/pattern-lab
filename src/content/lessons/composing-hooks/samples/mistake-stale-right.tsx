import { useEffect, useEffectEvent } from 'react'
import { saveGarden } from './garden'
import { useHistory } from './use-history'

function useShortcut(key: string, action: () => void) {
  const onKey = useEffectEvent(() => action())
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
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
  const { value: plants, set } = useHistory<string[]>([])
  useShortcut('s', () => saveGarden('home', plants))
  return <button onClick={() => set([...plants, 'Basil'])}>Add Basil ({plants.length} planted)</button>
}
