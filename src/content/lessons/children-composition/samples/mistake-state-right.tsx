import { useState, type ReactNode } from 'react'
import { Chart } from './chart'

function Resizable({ children }: { children: ReactNode }) {
  const [wide, setWide] = useState(false)
  return (
    <div className={wide ? 'wide' : 'narrow'}>
      <button onClick={() => setWide(!wide)}>Resize</button>
      {children}
    </div>
  )
}

export function Page() {
  return <Resizable><Chart /></Resizable>
}
