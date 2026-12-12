import { useState } from 'react'
import { Chart } from './chart'

export function Page() {
  const [wide, setWide] = useState(false)
  return (
    <div className={wide ? 'wide' : 'narrow'}>
      <button onClick={() => setWide(!wide)}>Resize</button>
      <Chart />
    </div>
  )
}
