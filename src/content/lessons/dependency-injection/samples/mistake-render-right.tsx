import { useState } from 'react'
import { ScaleContext } from './scale-context'
import { connectScale } from './scale-driver'
import { Till } from './till'

const scale = connectScale('USB 1')

export function Counter() {
  const [help, setHelp] = useState(false)

  return (
    <ScaleContext value={scale}>
      <button onClick={() => setHelp(!help)}>Help</button>
      {help && <p>Put the cheese on the scale.</p>}
      <Till />
    </ScaleContext>
  )
}
