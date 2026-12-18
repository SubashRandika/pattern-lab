import { useEffect, useState } from 'react'
import { saveGarden } from './garden'

function usePlanner() {
  const [state, setState] = useState({ past: [] as string[][], plants: [] as string[], status: 'saved' })

  useEffect(() => {
    if (state.status !== 'unsaved') return
    const timer = setTimeout(async () => {
      setState({ ...state, status: 'saving' })
      await saveGarden('home', state.plants)
      setState({ ...state, status: 'saved' })
    }, 2000)
    return () => clearTimeout(timer)
  }, [state])

  const add = (seed: string) => setState({ past: [...state.past, state.plants], plants: [...state.plants, seed], status: 'unsaved' })
  const undo = () => setState({ past: state.past.slice(0, -1), plants: state.past.at(-1) ?? [], status: 'unsaved' })
  return { plants: state.plants, add, undo, status: state.status }
}

export function GardenPlanner() {
  const { plants, add, status } = usePlanner()
  return (
    <section>
      <button onClick={() => add('Basil')}>Add Basil</button>
      <button onClick={() => add('Carrot')}>Add Carrot</button>
      <p>{plants.join(', ') || 'Nothing yet'}: {status}</p>
    </section>
  )
}
