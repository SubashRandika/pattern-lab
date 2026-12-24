import { useState } from 'react'
import { ScaleContext } from './scale-context'
import { connectScale } from './scale-driver'
import { Till } from './till'

export function Counter() {
  const [help, setHelp] = useState(false)
  const scale = connectScale('USB 1')

  return (
    <ScaleContext value={scale}>
      <button onClick={() => setHelp(!help)}>Help</button>
      {help && <p>Put the cheese on the scale.</p>}
      <Till />
    </ScaleContext>
  )
}
