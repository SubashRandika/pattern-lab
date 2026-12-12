import { useState } from 'react'

export function Stopwatch() {
  const [running, setRunning] = useState(false)

  const stop = () => {
    setRunning(false)
    document.querySelector('input')?.focus()
  }

  return (
    <>
      {running ? <button onClick={stop}>Stop</button> : <button onClick={() => setRunning(true)}>Start</button>}
      <label>What did you do? <input /></label>
    </>
  )
}
