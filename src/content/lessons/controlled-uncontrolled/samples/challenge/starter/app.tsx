import { useState } from 'react'
import { SizePicker } from './size-picker'

export function App() {
  const [size, setSize] = useState('')
  return (
    <>
      {/* Once SizePicker takes a value, pass size to it. Then Clear can empty it. */}
      <SizePicker sizes={['S', 'M', 'L']} onChange={setSize} />
      <p>Chosen: {size || 'nothing'}</p>
      <button onClick={() => setSize('')}>Clear</button>
    </>
  )
}
