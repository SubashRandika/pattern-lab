import { useState } from 'react'
import { counterScale } from './counter-scale'
import { practiceScale } from './practice-scale'
import { ScaleContext } from './scale-context'
import { CustomerScreen, Till } from './till'

export function CounterPage() {
  const [practice, setPractice] = useState(false)

  return (
    <ScaleContext value={practice ? practiceScale : counterScale}>
      <h1>{practice ? 'Practice' : 'Cheese counter'}</h1>
      <button onClick={() => setPractice(!practice)}>
        {practice ? 'Back to selling' : 'Practise'}
      </button>
      <Till />
      <CustomerScreen />
    </ScaleContext>
  )
}
