import { useState } from 'react'
import { Button } from './button'
import { styles } from './styles'

export function LaundryPage() {
  const [running, setRunning] = useState(true)
  return (
    <>
      <style>{styles}</style>
      <h1>Machine 4</h1>
      <p role="status">{running ? 'Washing' : 'Ready'}</p>
      {running
        ? <Button tone="danger" size="small" className="below"
            onClick={() => setRunning(false)}>Stop</Button>
        : <Button tone="main" onClick={() => setRunning(true)}>Start</Button>}
    </>
  )
}
